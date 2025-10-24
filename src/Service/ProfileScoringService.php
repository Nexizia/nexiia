<?php

namespace App\Service;

use App\Entity\Profile;
use App\Entity\SearchConfiguration;

/**
 * Service for calculating profile scores based on configuration criteria
 */
class ProfileScoringService
{
    private const BASE_SCORE = 50;

    // Score weights
    private const EXPERIENCE_BASE = 10;
    private const EXPERIENCE_BONUS_MAX = 10;
    private const EXPERIENCE_PENALTY = 15;

    private const BUDGET_BASE = 10;
    private const BUDGET_BONUS_MAX = 5;
    private const BUDGET_PENALTY = 10;

    private const SECTEUR_EXACT_MATCH = 20;
    private const SECTEUR_SIMILAR_MATCH = 10;

    private const LOCALISATION_CITY_MATCH = 15;
    private const LOCALISATION_REGION_MATCH = 10;
    private const LOCALISATION_COUNTRY_MATCH = 5;

    /**
     * Similar sectors mapping
     */
    private const SECTOR_SIMILARITIES = [
        'restauration' => ['restauration rapide', 'food', 'alimentation', 'café', 'boulangerie'],
        'immobilier' => ['agence immobilière', 'transaction', 'gestion locative'],
        'services' => ['service à la personne', 'nettoyage', 'maintenance'],
        'commerce' => ['retail', 'vente', 'boutique', 'magasin'],
        'beauté' => ['coiffure', 'esthétique', 'bien-être', 'spa'],
        'automobile' => ['garage', 'entretien auto', 'carrosserie'],
        'formation' => ['éducation', 'enseignement', 'coaching'],
        'santé' => ['médical', 'paramédical', 'pharmacie'],
    ];

    /**
     * French regions mapping
     */
    private const REGION_CITIES = [
        'ile-de-france' => ['paris', 'versailles', 'nanterre', 'créteil', 'bobigny', 'pontoise', 'évry', 'melun'],
        'auvergne-rhone-alpes' => ['lyon', 'grenoble', 'saint-étienne', 'chambéry', 'annecy', 'clermont-ferrand'],
        'provence-alpes-cote-azur' => ['marseille', 'nice', 'toulon', 'aix-en-provence', 'avignon', 'cannes'],
        'nouvelle-aquitaine' => ['bordeaux', 'limoges', 'poitiers', 'la rochelle', 'pau', 'bayonne'],
        'occitanie' => ['toulouse', 'montpellier', 'nîmes', 'perpignan', 'béziers', 'carcassonne'],
        'hauts-de-france' => ['lille', 'amiens', 'arras', 'valenciennes', 'calais', 'dunkerque'],
        'bretagne' => ['rennes', 'brest', 'quimper', 'lorient', 'vannes', 'saint-malo'],
        'grand-est' => ['strasbourg', 'reims', 'metz', 'mulhouse', 'nancy', 'colmar'],
        'normandie' => ['rouen', 'caen', 'le havre', 'cherbourg', 'évreux', 'alençon'],
        'pays-de-la-loire' => ['nantes', 'angers', 'le mans', 'la roche-sur-yon', 'laval', 'saint-nazaire'],
        'centre-val-de-loire' => ['orléans', 'tours', 'bourges', 'blois', 'chartres', 'châteauroux'],
        'bourgogne-franche-comte' => ['dijon', 'besançon', 'belfort', 'chalon-sur-saône', 'auxerre'],
    ];

    /**
     * Calculate score for a profile against configuration criteria
     */
    public function calculateScore(Profile $profile, SearchConfiguration $config): array
    {
        $score = self::BASE_SCORE;
        $details = [];

        // Score experience
        $experienceScore = $this->calculateExperienceScore($profile, $config);
        $score += $experienceScore;
        $details['experience'] = $experienceScore;

        // Score budget
        $budgetScore = $this->calculateBudgetScore($profile, $config);
        $score += $budgetScore;
        $details['budget'] = $budgetScore;

        // Score secteur
        $secteurScore = $this->calculateSecteurScore($profile, $config);
        $score += $secteurScore;
        $details['secteur'] = $secteurScore;

        // Score localisation
        $localisationScore = $this->calculateLocalisationScore($profile, $config);
        $score += $localisationScore;
        $details['localisation'] = $localisationScore;

        // Ensure score is between 0 and 100
        $finalScore = max(0, min(100, $score));

        return [
            'score' => $finalScore,
            'details' => $details,
        ];
    }

    /**
     * Calculate experience score
     */
    private function calculateExperienceScore(Profile $profile, SearchConfiguration $config): int
    {
        $profileExp = $profile->getExperience() ?? 0;
        $minExp = $config->getExperienceMin() ?? 0;

        if ($profileExp >= $minExp) {
            $baseScore = self::EXPERIENCE_BASE;
            $yearsAbove = $profileExp - $minExp;
            $bonus = min(self::EXPERIENCE_BONUS_MAX, $yearsAbove * 2);
            return $baseScore + $bonus;
        }

        return -self::EXPERIENCE_PENALTY;
    }

    /**
     * Calculate budget score
     */
    private function calculateBudgetScore(Profile $profile, SearchConfiguration $config): int
    {
        $profileBudget = (float) ($profile->getBudget() ?? 0);
        $minBudget = (float) ($config->getBudgetMin() ?? 0);

        if ($minBudget == 0) {
            return 0;
        }

        if ($profileBudget >= $minBudget) {
            $baseScore = self::BUDGET_BASE;
            $budgetRatio = ($profileBudget - $minBudget) / $minBudget;
            $bonus = min(self::BUDGET_BONUS_MAX, floor($budgetRatio * 10));
            return $baseScore + $bonus;
        }

        return -self::BUDGET_PENALTY;
    }

    /**
     * Calculate secteur match score
     */
    private function calculateSecteurScore(Profile $profile, SearchConfiguration $config): int
    {
        $profileSecteur = $this->normalize($profile->getSecteur() ?? '');
        $configSecteur = $this->normalize($config->getSecteur() ?? '');

        if (empty($configSecteur)) {
            return 0;
        }

        // Exact match
        if ($profileSecteur === $configSecteur) {
            return self::SECTEUR_EXACT_MATCH;
        }

        // Partial match
        if (str_contains($profileSecteur, $configSecteur) || str_contains($configSecteur, $profileSecteur)) {
            return self::SECTEUR_EXACT_MATCH;
        }

        // Similar sectors
        if ($this->areSectorsSimilar($profileSecteur, $configSecteur)) {
            return self::SECTEUR_SIMILAR_MATCH;
        }

        return 0;
    }

    /**
     * Calculate localisation match score
     */
    private function calculateLocalisationScore(Profile $profile, SearchConfiguration $config): int
    {
        $profileLoc = $this->normalize($profile->getLocalisation() ?? '');
        $configLoc = $this->normalize($config->getLocalisation() ?? '');

        if (empty($configLoc)) {
            return 0;
        }

        // Same city (exact or partial match)
        if ($profileLoc === $configLoc ||
            str_contains($profileLoc, $configLoc) ||
            str_contains($configLoc, $profileLoc)) {
            return self::LOCALISATION_CITY_MATCH;
        }

        // Same region
        if ($this->isSameRegion($profileLoc, $configLoc)) {
            return self::LOCALISATION_REGION_MATCH;
        }

        // Same country (both in France)
        if ($this->isSameCountry($profileLoc, $configLoc)) {
            return self::LOCALISATION_COUNTRY_MATCH;
        }

        return 0;
    }

    /**
     * Check if two sectors are similar
     */
    private function areSectorsSimilar(string $sector1, string $sector2): bool
    {
        foreach (self::SECTOR_SIMILARITIES as $mainSector => $similarSectors) {
            $allSectors = array_merge([$mainSector], $similarSectors);

            $match1 = false;
            $match2 = false;

            foreach ($allSectors as $sector) {
                if (str_contains($sector1, $sector) || str_contains($sector, $sector1)) {
                    $match1 = true;
                }
                if (str_contains($sector2, $sector) || str_contains($sector, $sector2)) {
                    $match2 = true;
                }
            }

            if ($match1 && $match2) {
                return true;
            }
        }

        return false;
    }

    /**
     * Check if two locations are in the same region
     */
    private function isSameRegion(string $loc1, string $loc2): bool
    {
        foreach (self::REGION_CITIES as $region => $cities) {
            $inRegion1 = false;
            $inRegion2 = false;

            foreach ($cities as $city) {
                if (str_contains($loc1, $city)) {
                    $inRegion1 = true;
                }
                if (str_contains($loc2, $city)) {
                    $inRegion2 = true;
                }
            }

            if ($inRegion1 && $inRegion2) {
                return true;
            }
        }

        return false;
    }

    /**
     * Check if both locations are in France (simple heuristic)
     */
    private function isSameCountry(string $loc1, string $loc2): bool
    {
        // Simple check: if both contain "france" or neither contains a foreign country name
        $foreignCountries = ['belgique', 'suisse', 'luxembourg', 'allemagne', 'espagne', 'italie'];

        foreach ($foreignCountries as $country) {
            if (str_contains($loc1, $country) || str_contains($loc2, $country)) {
                return false;
            }
        }

        return true;
    }

    /**
     * Suggest action based on score
     */
    public function suggestAction(int $score, string $status): string
    {
        if ($status === 'engage') {
            return 'Planifier une visite au siège';
        }

        return match(true) {
            $score >= 85 => 'Appel téléphonique prioritaire',
            $score >= 75 => 'Message LinkedIn personnalisé',
            $score >= 60 => 'Email de présentation',
            default => 'Suivi différé'
        };
    }

    /**
     * Normalize string for comparison
     */
    private function normalize(string $value): string
    {
        $value = mb_strtolower($value, 'UTF-8');
        $value = preg_replace('/[^a-z0-9\s-]/', '', $value);
        return trim($value);
    }

    /**
     * Calculate score for multiple profiles in batch
     */
    public function calculateScoresForProfiles(array $profiles, SearchConfiguration $config): void
    {
        foreach ($profiles as $profile) {
            $result = $this->calculateScore($profile, $config);
            $profile->setScore($result['score']);
            $profile->setScoringDetails($result['details']);
            $profile->setSuggestedAction(
                $this->suggestAction($result['score'], $profile->getStatus())
            );
        }
    }
}
