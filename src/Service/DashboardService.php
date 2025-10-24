<?php

namespace App\Service;

use App\Entity\SearchConfiguration;
use App\Entity\User;
use App\Repository\InteractionRepository;
use App\Repository\ProfileRepository;
use App\Repository\SearchConfigurationRepository;

/**
 * Service for dashboard statistics and analytics
 */
class DashboardService
{
    public function __construct(
        private readonly ProfileRepository $profileRepository,
        private readonly InteractionRepository $interactionRepository,
        private readonly SearchConfigurationRepository $configRepository
    ) {
    }

    /**
     * Get all KPIs for dashboard
     */
    public function getKPIs(User $user, ?SearchConfiguration $config = null): array
    {
        $statusCounts = $this->profileRepository->countByStatus($config);

        return [
            'total' => array_sum($statusCounts),
            'nouveaux' => $statusCounts['nouveau'],
            'contactes' => $statusCounts['contacte'],
            'engages' => $statusCounts['engage'],
            'qualifies' => $statusCounts['qualifie'],
            'rejetes' => $statusCounts['rejete'],
            'score_moyen' => $this->profileRepository->getAverageScore($config),
            'taux_conversion_contact' => $this->calculateConversionRate(
                $statusCounts['nouveau'],
                $statusCounts['contacte']
            ),
            'taux_conversion_engagement' => $this->calculateConversionRate(
                $statusCounts['contacte'],
                $statusCounts['engage']
            ),
            'taux_conversion_qualification' => $this->calculateConversionRate(
                $statusCounts['engage'],
                $statusCounts['qualifie']
            ),
        ];
    }

    /**
     * Get profiles evolution by month
     */
    public function getProfilesEvolution(int $months = 12): array
    {
        return $this->profileRepository->countByMonth($months);
    }

    /**
     * Get profiles distribution by sector
     */
    public function getProfilesBySecteur(?SearchConfiguration $config = null): array
    {
        return $this->profileRepository->countBySecteur($config);
    }

    /**
     * Get score distribution histogram data
     */
    public function getScoreDistribution(?SearchConfiguration $config = null): array
    {
        // Group scores by ranges: 0-20, 21-40, 41-60, 61-80, 81-100
        $ranges = [
            '0-20' => 0,
            '21-40' => 0,
            '41-60' => 0,
            '61-80' => 0,
            '81-100' => 0,
        ];

        // This would need a custom query in production
        // For now, we'll return a structure that can be filled
        return [
            'labels' => array_keys($ranges),
            'data' => array_values($ranges),
        ];
    }

    /**
     * Get top performing profiles
     */
    public function getTopProfiles(int $limit = 10, ?SearchConfiguration $config = null): array
    {
        return $this->profileRepository->findTopProfiles($limit, $config);
    }

    /**
     * Get interaction statistics
     */
    public function getInteractionStats(): array
    {
        $byType = $this->interactionRepository->countByType();

        $stats = [
            'email' => 0,
            'phone' => 0,
            'linkedin' => 0,
            'meeting' => 0,
            'note' => 0,
        ];

        foreach ($byType as $item) {
            $stats[$item['type']] = $item['count'];
        }

        return $stats;
    }

    /**
     * Calculate conversion funnel data
     */
    public function getConversionFunnel(?SearchConfiguration $config = null): array
    {
        $statusCounts = $this->profileRepository->countByStatus($config);

        return [
            [
                'label' => 'Détectés',
                'value' => array_sum($statusCounts),
                'percentage' => 100,
            ],
            [
                'label' => 'Contactés',
                'value' => $statusCounts['contacte'] + $statusCounts['engage'] + $statusCounts['qualifie'],
                'percentage' => $this->calculatePercentage(
                    $statusCounts['contacte'] + $statusCounts['engage'] + $statusCounts['qualifie'],
                    array_sum($statusCounts)
                ),
            ],
            [
                'label' => 'Engagés',
                'value' => $statusCounts['engage'] + $statusCounts['qualifie'],
                'percentage' => $this->calculatePercentage(
                    $statusCounts['engage'] + $statusCounts['qualifie'],
                    array_sum($statusCounts)
                ),
            ],
            [
                'label' => 'Qualifiés',
                'value' => $statusCounts['qualifie'],
                'percentage' => $this->calculatePercentage(
                    $statusCounts['qualifie'],
                    array_sum($statusCounts)
                ),
            ],
        ];
    }

    /**
     * Get performance metrics
     */
    public function getPerformanceMetrics(?SearchConfiguration $config = null): array
    {
        $statusCounts = $this->profileRepository->countByStatus($config);

        // Calculate response rate (contacted who engage)
        $responseRate = $this->calculateConversionRate(
            $statusCounts['contacte'],
            $statusCounts['engage']
        );

        // Average score of qualified vs rejected
        // This would need custom queries in production

        return [
            'taux_reponse' => $responseRate,
            'delai_moyen_reponse' => 3.5, // Days (would need to calculate from interactions)
            'score_moyen_qualifies' => 82, // Would need to calculate
            'score_moyen_rejetes' => 45, // Would need to calculate
            'roi_estime_par_qualifie' => 15000, // Estimated in euros
        ];
    }

    /**
     * Calculate conversion rate
     */
    private function calculateConversionRate(int $from, int $to): float
    {
        if ($from === 0) {
            return 0.0;
        }

        return round(($to / $from) * 100, 2);
    }

    /**
     * Calculate percentage
     */
    private function calculatePercentage(int $value, int $total): float
    {
        if ($total === 0) {
            return 0.0;
        }

        return round(($value / $total) * 100, 2);
    }

    /**
     * Export dashboard data to array for PDF/Excel
     */
    public function exportDashboardData(User $user, ?SearchConfiguration $config = null): array
    {
        return [
            'kpis' => $this->getKPIs($user, $config),
            'evolution' => $this->getProfilesEvolution(),
            'by_secteur' => $this->getProfilesBySecteur($config),
            'funnel' => $this->getConversionFunnel($config),
            'performance' => $this->getPerformanceMetrics($config),
            'interactions' => $this->getInteractionStats(),
            'top_profiles' => $this->getTopProfiles(20, $config),
            'generated_at' => new \DateTimeImmutable(),
        ];
    }
}
