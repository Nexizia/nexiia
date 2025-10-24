<?php

namespace App\Service;

use App\Entity\SearchConfiguration;
use Smalot\PdfParser\Parser as PdfParser;
use Symfony\Contracts\HttpClient\HttpClientInterface;

/**
 * Service for AI-powered document analysis using Anthropic Claude API
 */
class AIAnalysisService
{
    private const MAX_TOKENS = 4000;
    private const TEMPERATURE = 0.3;

    public function __construct(
        private readonly HttpClientInterface $httpClient,
        private readonly string $anthropicApiKey,
        private readonly string $anthropicModel,
        private readonly string $projectDir
    ) {
    }

    /**
     * Extract criteria from document using Claude AI
     */
    public function extractCriteriaFromDocument(SearchConfiguration $config): array
    {
        // Read document content
        $filePath = $this->projectDir . '/var/uploads/configurations/' . $config->getSourceFile();
        $content = $this->readDocument($filePath, $config->getSourceType());

        // Build extraction prompt
        $prompt = $this->buildExtractionPrompt($content);

        // Call Claude API
        $response = $this->callClaudeAPI($prompt);

        // Parse and validate criteria
        return $this->validateCriteria($response);
    }

    /**
     * Read document based on type
     */
    private function readDocument(string $path, string $type): string
    {
        if (!file_exists($path)) {
            throw new \RuntimeException("Le fichier n'existe pas : {$path}");
        }

        return match($type) {
            'pdf' => $this->extractPdfText($path),
            'csv' => file_get_contents($path),
            'url' => file_get_contents($path),
            default => throw new \InvalidArgumentException("Type de document non supporté : {$type}")
        };
    }

    /**
     * Extract text from PDF using smalot/pdfparser
     */
    private function extractPdfText(string $path): string
    {
        try {
            $parser = new PdfParser();
            $pdf = $parser->parseFile($path);
            $text = $pdf->getText();

            if (empty(trim($text))) {
                throw new \RuntimeException("Le PDF ne contient pas de texte extractible");
            }

            return $text;
        } catch (\Exception $e) {
            throw new \RuntimeException("Erreur lors de l'extraction du PDF : " . $e->getMessage());
        }
    }

    /**
     * Build prompt for criteria extraction
     */
    private function buildExtractionPrompt(string $content): string
    {
        return <<<PROMPT
Tu es un assistant spécialisé dans l'analyse de profils de franchisés.

Analyse ce document décrivant un profil de franchisé idéal et extrait les critères suivants de manière précise :

Document :
{$content}

Tu dois extraire et retourner UNIQUEMENT un objet JSON avec cette structure exacte :
{
    "experience": nombre d'années d'expérience professionnelle minimum (entier),
    "budget": montant minimum en euros que le candidat doit avoir (entier),
    "secteur": secteur d'activité recherché (string),
    "localisation": ville ou région souhaitée (string)
}

Règles importantes :
- Si l'information n'est pas clairement trouvée dans le document, utilise des valeurs par défaut raisonnables :
  * experience: 5 (5 ans)
  * budget: 100000 (100 000 €)
  * secteur: "" (vide si non spécifié)
  * localisation: "" (vide si non spécifié)
- Ne retourne AUCUN texte en dehors du JSON
- Assure-toi que le JSON est valide et parsable
- Les valeurs doivent être réalistes pour un franchisé
- Le budget doit être entre 10 000 et 10 000 000 €
- L'expérience doit être entre 0 et 50 ans

Exemple de sortie attendue :
{
    "experience": 10,
    "budget": 150000,
    "secteur": "Restauration rapide",
    "localisation": "Île-de-France"
}

Maintenant, analyse le document et retourne uniquement le JSON.
PROMPT;
    }

    /**
     * Call Anthropic Claude API
     */
    private function callClaudeAPI(string $prompt): string
    {
        try {
            $response = $this->httpClient->request('POST', 'https://api.anthropic.com/v1/messages', [
                'headers' => [
                    'x-api-key' => $this->anthropicApiKey,
                    'anthropic-version' => '2023-06-01',
                    'content-type' => 'application/json',
                ],
                'json' => [
                    'model' => $this->anthropicModel,
                    'max_tokens' => self::MAX_TOKENS,
                    'temperature' => self::TEMPERATURE,
                    'messages' => [
                        [
                            'role' => 'user',
                            'content' => $prompt,
                        ],
                    ],
                ],
            ]);

            $data = $response->toArray();

            if (!isset($data['content'][0]['text'])) {
                throw new \RuntimeException("Réponse API invalide");
            }

            return $data['content'][0]['text'];

        } catch (\Exception $e) {
            throw new \RuntimeException("Erreur lors de l'appel à l'API Claude : " . $e->getMessage());
        }
    }

    /**
     * Validate and normalize extracted criteria
     */
    private function validateCriteria(string $jsonResponse): array
    {
        // Clean up response (remove markdown code blocks if present)
        $jsonResponse = preg_replace('/```json\s*|\s*```/', '', $jsonResponse);
        $jsonResponse = trim($jsonResponse);

        try {
            $criteria = json_decode($jsonResponse, true, 512, JSON_THROW_ON_ERROR);
        } catch (\JsonException $e) {
            throw new \RuntimeException("La réponse de l'IA n'est pas un JSON valide : " . $e->getMessage());
        }

        // Validate and normalize values
        return [
            'experience' => $this->validateExperience($criteria['experience'] ?? 5),
            'budget' => $this->validateBudget($criteria['budget'] ?? 100000),
            'secteur' => $this->validateSecteur($criteria['secteur'] ?? ''),
            'localisation' => $this->validateLocalisation($criteria['localisation'] ?? ''),
        ];
    }

    /**
     * Validate experience value
     */
    private function validateExperience(mixed $value): int
    {
        $experience = (int) $value;
        return max(0, min(50, $experience));
    }

    /**
     * Validate budget value
     */
    private function validateBudget(mixed $value): int
    {
        $budget = (int) $value;
        return max(10000, min(10000000, $budget));
    }

    /**
     * Validate secteur value
     */
    private function validateSecteur(mixed $value): string
    {
        return trim((string) $value);
    }

    /**
     * Validate localisation value
     */
    private function validateLocalisation(mixed $value): string
    {
        return trim((string) $value);
    }

    /**
     * Test API connection
     */
    public function testConnection(): bool
    {
        try {
            $response = $this->callClaudeAPI("Réponds uniquement 'OK' si tu reçois ce message.");
            return !empty($response);
        } catch (\Exception $e) {
            return false;
        }
    }
}
