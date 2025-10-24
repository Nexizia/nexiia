<?php

namespace App\Service;

use App\Entity\Profile;
use App\Entity\SearchConfiguration;
use App\Repository\ProfileRepository;

/**
 * Service for LinkedIn profile scraping (simulated in Phase 1)
 * In Phase 2, this will integrate with the LinkedIn API
 */
class LinkedInScraperService
{
    public function __construct(
        private readonly ProfileRepository $profileRepository,
        private readonly ProfileScoringService $scoringService
    ) {
    }

    /**
     * Search for profiles matching configuration criteria
     * Phase 1: Uses simulated database profiles
     * Phase 2: Will integrate with LinkedIn API
     */
    public function searchProfiles(SearchConfiguration $config, int $maxResults = 100): array
    {
        // In Phase 1, we search in the existing simulated profiles database
        $filters = $this->buildFilters($config);

        $queryBuilder = $this->profileRepository->createFilteredQueryBuilder($filters);
        $queryBuilder->setMaxResults($maxResults);

        $profiles = $queryBuilder->getQuery()->getResult();

        // Calculate scores for found profiles
        $this->scoringService->calculateScoresForProfiles($profiles, $config);

        // Save profiles with scores
        foreach ($profiles as $profile) {
            $profile->setSearchConfiguration($config);
            $this->profileRepository->save($profile, false);
        }

        $this->profileRepository->save($profiles[0] ?? new Profile(), true); // Flush once

        return $profiles;
    }

    /**
     * Build filters from configuration
     */
    private function buildFilters(SearchConfiguration $config): array
    {
        $filters = [];

        if ($secteur = $config->getSecteur()) {
            $filters['secteur'] = $secteur;
        }

        if ($localisation = $config->getLocalisation()) {
            $filters['localisation'] = $localisation;
        }

        // We'll filter experience and budget in a custom way if needed
        // For now, the repository handles basic text filters

        return $filters;
    }

    /**
     * Enrich profile data with additional information
     * In Phase 2, this will fetch additional data from LinkedIn
     */
    public function enrichProfile(Profile $profile): Profile
    {
        // Phase 1: No enrichment needed (simulated data is complete)
        // Phase 2: Will call LinkedIn API to get:
        // - Full work history
        // - Education
        // - Skills
        // - Recommendations
        // - Activity feed

        return $profile;
    }

    /**
     * Check if profile already exists
     */
    public function profileExists(string $linkedinUrl): bool
    {
        $existingProfile = $this->profileRepository->findOneBy([
            'linkedinUrl' => $linkedinUrl
        ]);

        return $existingProfile !== null;
    }

    /**
     * Get profile from LinkedIn URL
     * Phase 1: Simulated
     * Phase 2: Real LinkedIn scraping
     */
    public function getProfileFromUrl(string $url): ?array
    {
        // Phase 1: Return null (not implemented)
        // Phase 2: Will scrape LinkedIn profile page or use API

        return null;
    }

    /**
     * Estimate API rate limits and costs
     */
    public function estimateSearchCost(SearchConfiguration $config): array
    {
        // Estimation for LinkedIn API usage
        return [
            'estimated_results' => 50,
            'api_calls' => 50,
            'cost_estimate' => 0, // Free in Phase 1
            'time_estimate_seconds' => 10,
        ];
    }
}
