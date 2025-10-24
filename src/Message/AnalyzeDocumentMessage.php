<?php

namespace App\Message;

use Symfony\Component\Uid\Uuid;

/**
 * Message to trigger asynchronous document analysis
 */
class AnalyzeDocumentMessage
{
    public function __construct(
        private readonly Uuid $configId
    ) {
    }

    public function getConfigId(): Uuid
    {
        return $this->configId;
    }
}
