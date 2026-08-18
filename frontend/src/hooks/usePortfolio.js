import { useState, useEffect } from 'react';
import * as api from '../services/api';
import portfolioData from '../data/portfolioData';

// Helper to safely parse JSON string fields from API responses
const parseJsonField = (value) => {
  if (Array.isArray(value)) return value;
  if (typeof value === 'string') {
    try { return JSON.parse(value); } catch { return []; }
  }
  return [];
};

// Transform API project data to match frontend expectations
const transformProjects = (projects) => {
  if (!Array.isArray(projects)) return portfolioData.projects;
  return projects.map(p => ({
    ...p,
    features: parseJsonField(p.features),
    technologies: parseJsonField(p.technologies),
  }));
};

// Transform API experience data
const transformExperience = (experience) => {
  if (!Array.isArray(experience)) return portfolioData.experience;
  return experience.map(e => ({
    ...e,
    responsibilities: parseJsonField(e.responsibilities),
  }));
};

// Extract profile from API array response
const extractProfile = (data) => {
  if (!data) return portfolioData.profile;
  const rawProfile = Array.isArray(data) ? (data[0] || portfolioData.profile) : data;
  return {
    ...rawProfile,
    github: rawProfile.github || rawProfile.github_url,
    linkedin: rawProfile.linkedin || rawProfile.linkedin_url
  };
};

export const usePortfolio = () => {
  const [data, setData] = useState({
    profile: null,
    skills: [],
    experience: [],
    projects: [],
    certifications: [],
    education: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [
          profileRes,
          skillsRes,
          experienceRes,
          projectsRes,
          certificationsRes,
          educationRes
        ] = await Promise.all([
          api.fetchProfile().catch(() => null),
          api.fetchSkills().catch(() => null),
          api.fetchExperience().catch(() => null),
          api.fetchProjects().catch(() => null),
          api.fetchCertifications().catch(() => null),
          api.fetchEducation().catch(() => null),
        ]);

        const hasApiData = profileRes?.data || skillsRes?.data;

        if (hasApiData) {
          setData({
            profile: extractProfile(profileRes?.data),
            skills: skillsRes?.data || portfolioData.skills,
            experience: transformExperience(experienceRes?.data),
            projects: transformProjects(projectsRes?.data),
            certifications: certificationsRes?.data || portfolioData.certifications,
            education: educationRes?.data || portfolioData.education
          });
        } else {
          setData(portfolioData);
        }
      } catch (err) {
        console.warn('API unavailable, using local data:', err);
        setData(portfolioData);
        setError('Using offline data');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return { ...data, loading, error };
};
