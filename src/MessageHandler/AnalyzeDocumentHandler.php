<?php

namespace App\MessageHandler;

use App\Message\AnalyzeDocumentMessage;
use App\Repository\SearchConfigurationRepository;
use App\Service\AIAnalysisService;
use Psr\Log\LoggerInterface;
use Symfony\Component\Messenger\Attribute\AsMessageHandler;

#[AsMessageHandler]
class AnalyzeDocumentHandler
{
    public function __construct(
        private readonly AIAnalysisService $aiAnalysis,
        private readonly SearchConfigurationRepository $configRepo,
        private readonly LoggerInterface $logger
    ) {
    }

    public function __invoke(AnalyzeDocumentMessage $message): void
    {
        $configId = $message->getConfigId();
        $this->logger->info('Starting document analysis', ['configId' => $configId]);

        $config = $this->configRepo->find($configId);

        if (!$config) {
            $this->logger->error('Configuration not found', ['configId' => $configId]);
            return;
        }

        try {
            // Set status to analyzing
            $config->setStatus('analyzing');
            $this->configRepo->save($config);

            // Extract criteria using AI
            $criteria = $this->aiAnalysis->extractCriteriaFromDocument($config);

            $this->logger->info('Criteria extracted successfully', [
                'configId' => $configId,
                'criteria' => $criteria,
            ]);

            // Update configuration with extracted criteria
            $config->setExtractedCriteria($criteria);
            $config->setExperienceMin($criteria['experience']);
            $config->setBudgetMin((string) $criteria['budget']);
            $config->setSecteur($criteria['secteur']);
            $config->setLocalisation($criteria['localisation']);
            $config->setStatus('completed');
            $config->setErrorMessage(null);

            $this->configRepo->save($config);

            $this->logger->info('Document analysis completed successfully', [
                'configId' => $configId,
            ]);

        } catch (\Exception $e) {
            $this->logger->error('Document analysis failed', [
                'configId' => $configId,
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);

            $config->setStatus('failed');
            $config->setErrorMessage($e->getMessage());
            $this->configRepo->save($config);

            throw $e; // Re-throw for Messenger retry mechanism
        }
    }
}
