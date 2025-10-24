<?php

namespace App\Message;

use Symfony\Component\Uid\Uuid;

/**
 * Message to trigger asynchronous profile search
 */
class SearchProfilesMessage
{
    public function __construct(
        private readonly Uuid $configId,
        private readonly int $maxResults = 100
    ) {
    }

    public function getConfigId(): Uuid
    {
        return $this->configId;
    }

    public function getMaxResults(): int
    {
        return $this->maxResults;
    }
}
