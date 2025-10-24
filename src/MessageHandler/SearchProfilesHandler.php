<?php

namespace App\MessageHandler;

use App\Message\SearchProfilesMessage;
use App\Repository\SearchConfigurationRepository;
use App\Service\LinkedInScraperService;
use Psr\Log\LoggerInterface;
use Symfony\Component\Messenger\Attribute\AsMessageHandler;

#[AsMessageHandler]
class SearchProfilesHandler
{
    public function __construct(
        private readonly LinkedInScraperService $scraperService,
        private readonly SearchConfigurationRepository $configRepo,
        private readonly LoggerInterface $logger
    ) {
    }

    public function __invoke(SearchProfilesMessage $message): void
    {
        $configId = $message->getConfigId();
        $maxResults = $message->getMaxResults();

        $this->logger->info('Starting profile search', [
            'configId' => $configId,
            'maxResults' => $maxResults,
        ]);

        $config = $this->configRepo->find($configId);

        if (!$config) {
            $this->logger->error('Configuration not found', ['configId' => $configId]);
            return;
        }

        if (!$config->isCompleted()) {
            $this->logger->warning('Configuration not completed, cannot search', [
                'configId' => $configId,
                'status' => $config->getStatus(),
            ]);
            return;
        }

        try {
            // Search for profiles (simulated in Phase 1)
            $profiles = $this->scraperService->searchProfiles($config, $maxResults);

            $this->logger->info('Profile search completed', [
                'configId' => $configId,
                'found' => count($profiles),
            ]);

        } catch (\Exception $e) {
            $this->logger->error('Profile search failed', [
                'configId' => $configId,
                'error' => $e->getMessage(),
            ]);

            throw $e;
        }
    }
}
