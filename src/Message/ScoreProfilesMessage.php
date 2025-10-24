<?php

namespace App\Message;

use Symfony\Component\Uid\Uuid;

/**
 * Message to trigger asynchronous profile scoring
 */
class ScoreProfilesMessage
{
    public function __construct(
        private readonly Uuid $configId,
        private readonly array $profileIds = []
    ) {
    }

    public function getConfigId(): Uuid
    {
        return $this->configId;
    }

    public function getProfileIds(): array
    {
        return $this->profileIds;
    }
}
