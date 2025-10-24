<?php

namespace App\Controller;

use App\Repository\SearchConfigurationRepository;
use App\Service\DashboardService;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class DashboardController extends AbstractController
{
    public function __construct(
        private readonly DashboardService $dashboardService,
        private readonly SearchConfigurationRepository $configRepository
    ) {
    }

    #[Route('/dashboard', name: 'app_dashboard')]
    public function index(Request $request): Response
    {
        $user = $this->getUser();

        // Get configuration filter if specified
        $configId = $request->query->get('config');
        $config = null;

        if ($configId) {
            $config = $this->configRepository->find($configId);

            if ($config && $config->getUser() !== $user) {
                throw $this->createAccessDeniedException();
            }
        }

        // Get all data for dashboard
        $kpis = $this->dashboardService->getKPIs($user, $config);
        $evolution = $this->dashboardService->getProfilesEvolution(12);
        $bySecteur = $this->dashboardService->getProfilesBySecteur($config);
        $funnel = $this->dashboardService->getConversionFunnel($config);
        $performance = $this->dashboardService->getPerformanceMetrics($config);
        $topProfiles = $this->dashboardService->getTopProfiles(10, $config);
        $interactions = $this->dashboardService->getInteractionStats();

        // Get available configurations for filter
        $configurations = $this->configRepository->findCompletedByUser($user);

        return $this->render('dashboard/index.html.twig', [
            'kpis' => $kpis,
            'evolution' => $evolution,
            'by_secteur' => $bySecteur,
            'funnel' => $funnel,
            'performance' => $performance,
            'top_profiles' => $topProfiles,
            'interactions' => $interactions,
            'configurations' => $configurations,
            'selected_config' => $config,
        ]);
    }

    #[Route('/dashboard/export', name: 'app_dashboard_export')]
    public function export(Request $request): Response
    {
        $user = $this->getUser();

        $configId = $request->query->get('config');
        $config = null;

        if ($configId) {
            $config = $this->configRepository->find($configId);

            if ($config && $config->getUser() !== $user) {
                throw $this->createAccessDeniedException();
            }
        }

        $data = $this->dashboardService->exportDashboardData($user, $config);

        // For now, return JSON
        // In production, this would generate a PDF or Excel file
        $response = new Response(json_encode($data, JSON_PRETTY_PRINT));
        $response->headers->set('Content-Type', 'application/json');
        $response->headers->set('Content-Disposition', 'attachment; filename="dashboard_' . date('Y-m-d') . '.json"');

        return $response;
    }
}
