<?php

namespace App\MessageHandler;

use App\Message\ScoreProfilesMessage;
use App\Repository\ProfileRepository;
use App\Repository\SearchConfigurationRepository;
use App\Service\ProfileScoringService;
use Psr\Log\LoggerInterface;
use Symfony\Component\Messenger\Attribute\AsMessageHandler;

#[AsMessageHandler]
class ScoreProfilesHandler
{
    public function __construct(
        private readonly ProfileScoringService $scoringService,
        private readonly ProfileRepository $profileRepo,
        private readonly SearchConfigurationRepository $configRepo,
        private readonly LoggerInterface $logger
    ) {
    }

    public function __invoke(ScoreProfilesMessage $message): void
    {
        $configId = $message->getConfigId();
        $this->logger->info('Starting profile scoring', ['configId' => $configId]);

        $config = $this->configRepo->find($configId);

        if (!$config) {
            $this->logger->error('Configuration not found', ['configId' => $configId]);
            return;
        }

        try {
            // Get profiles to score
            if (empty($message->getProfileIds())) {
                // Score all profiles for this configuration
                $profiles = $config->getProfiles()->toArray();
            } else {
                // Score specific profiles
                $profiles = [];
                foreach ($message->getProfileIds() as $profileId) {
                    $profile = $this->profileRepo->find($profileId);
                    if ($profile) {
                        $profiles[] = $profile;
                    }
                }
            }

            $this->logger->info('Scoring profiles', [
                'configId' => $configId,
                'count' => count($profiles),
            ]);

            // Calculate scores
            $this->scoringService->calculateScoresForProfiles($profiles, $config);

            // Save profiles
            foreach ($profiles as $profile) {
                $this->profileRepo->save($profile, false);
            }
            $this->profileRepo->save($profiles[0] ?? $profiles[0], true); // Flush once

            $this->logger->info('Profile scoring completed', [
                'configId' => $configId,
                'scored' => count($profiles),
            ]);

        } catch (\Exception $e) {
            $this->logger->error('Profile scoring failed', [
                'configId' => $configId,
                'error' => $e->getMessage(),
            ]);

            throw $e;
        }
    }
}
