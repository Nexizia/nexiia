<?php

namespace App\Controller;

use App\Entity\Interaction;
use App\Entity\Profile;
use App\Form\InteractionType;
use App\Repository\InteractionRepository;
use App\Repository\ProfileRepository;
use App\Repository\SearchConfigurationRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/profiles')]
class ProfileController extends AbstractController
{
    private const PROFILES_PER_PAGE = 20;

    public function __construct(
        private readonly ProfileRepository $profileRepository,
        private readonly InteractionRepository $interactionRepository,
        private readonly SearchConfigurationRepository $configRepository
    ) {
    }

    #[Route('/', name: 'app_profile_index')]
    public function index(Request $request): Response
    {
        // Build filters from request
        $filters = [
            'search' => $request->query->get('search', ''),
            'status' => $request->query->get('status', ''),
            'secteur' => $request->query->get('secteur', ''),
            'localisation' => $request->query->get('localisation', ''),
            'scoreMin' => $request->query->get('scoreMin', ''),
            'scoreMax' => $request->query->get('scoreMax', ''),
            'configurationId' => $request->query->get('config', ''),
            'orderBy' => $request->query->get('orderBy', 'score'),
            'orderDirection' => $request->query->get('orderDirection', 'DESC'),
        ];

        // Get paginated results
        $page = max(1, $request->query->getInt('page', 1));
        $offset = ($page - 1) * self::PROFILES_PER_PAGE;

        $queryBuilder = $this->profileRepository->createFilteredQueryBuilder($filters);
        $queryBuilder->setMaxResults(self::PROFILES_PER_PAGE)->setFirstResult($offset);

        $profiles = $queryBuilder->getQuery()->getResult();

        // Count total for pagination
        $countQb = $this->profileRepository->createFilteredQueryBuilder($filters);
        $total = count($countQb->getQuery()->getResult());
        $totalPages = ceil($total / self::PROFILES_PER_PAGE);

        // Get available configurations for filter
        $configurations = $this->configRepository->findCompletedByUser($this->getUser());

        return $this->render('profile/index.html.twig', [
            'profiles' => $profiles,
            'configurations' => $configurations,
            'filters' => $filters,
            'page' => $page,
            'totalPages' => $totalPages,
            'total' => $total,
        ]);
    }

    #[Route('/{id}', name: 'app_profile_show')]
    public function show(Profile $profile): Response
    {
        // Check access (profile must belong to user's configuration)
        if ($profile->getSearchConfiguration()->getUser() !== $this->getUser()) {
            throw $this->createAccessDeniedException();
        }

        $interactions = $this->interactionRepository->findByProfile($profile);

        return $this->render('profile/show.html.twig', [
            'profile' => $profile,
            'interactions' => $interactions,
        ]);
    }

    #[Route('/{id}/update-status', name: 'app_profile_update_status', methods: ['POST'])]
    public function updateStatus(Request $request, Profile $profile): Response
    {
        if ($profile->getSearchConfiguration()->getUser() !== $this->getUser()) {
            throw $this->createAccessDeniedException();
        }

        $newStatus = $request->request->get('status');

        if (in_array($newStatus, ['nouveau', 'contacte', 'engage', 'qualifie', 'rejete'])) {
            $profile->setStatus($newStatus);

            if (in_array($newStatus, ['contacte', 'engage', 'qualifie'])) {
                $profile->setLastContactDate(new \DateTimeImmutable());
            }

            $this->profileRepository->save($profile);

            $this->addFlash('success', 'Statut mis à jour');
        } else {
            $this->addFlash('error', 'Statut invalide');
        }

        return $this->redirectToRoute('app_profile_show', ['id' => $profile->getId()]);
    }

    #[Route('/{id}/add-interaction', name: 'app_profile_add_interaction', methods: ['GET', 'POST'])]
    public function addInteraction(Request $request, Profile $profile): Response
    {
        if ($profile->getSearchConfiguration()->getUser() !== $this->getUser()) {
            throw $this->createAccessDeniedException();
        }

        $interaction = new Interaction();
        $interaction->setProfile($profile);
        $interaction->setCreatedBy($this->getUser());

        $form = $this->createForm(InteractionType::class, $interaction);
        $form->handleRequest($request);

        if ($form->isSubmitted() && $form->isValid()) {
            $this->interactionRepository->save($interaction);

            // Update last contact date
            $profile->setLastContactDate(new \DateTimeImmutable());
            $this->profileRepository->save($profile);

            $this->addFlash('success', 'Interaction ajoutée');

            return $this->redirectToRoute('app_profile_show', ['id' => $profile->getId()]);
        }

        return $this->render('profile/add_interaction.html.twig', [
            'profile' => $profile,
            'form' => $form->createView(),
        ]);
    }

    #[Route('/export/csv', name: 'app_profile_export_csv')]
    public function exportCsv(Request $request): Response
    {
        $filters = [
            'search' => $request->query->get('search', ''),
            'status' => $request->query->get('status', ''),
            'configurationId' => $request->query->get('config', ''),
        ];

        $profiles = $this->profileRepository->createFilteredQueryBuilder($filters)
            ->setMaxResults(1000) // Limit export
            ->getQuery()
            ->getResult();

        // Generate CSV
        $csv = [];
        $csv[] = [
            'Prénom',
            'Nom',
            'Poste',
            'Entreprise',
            'Localisation',
            'Expérience',
            'Secteur',
            'Budget',
            'Score',
            'Statut',
            'Email',
            'Téléphone',
            'LinkedIn',
        ];

        foreach ($profiles as $profile) {
            $csv[] = [
                $profile->getPrenom(),
                $profile->getNom(),
                $profile->getPoste(),
                $profile->getEntreprise(),
                $profile->getLocalisation(),
                $profile->getExperience(),
                $profile->getSecteur(),
                $profile->getBudget(),
                $profile->getScore(),
                $profile->getStatus(),
                $profile->getEmail(),
                $profile->getPhone(),
                $profile->getLinkedinUrl(),
            ];
        }

        // Create CSV response
        $response = new Response();
        $response->headers->set('Content-Type', 'text/csv');
        $response->headers->set('Content-Disposition', 'attachment; filename="profiles_' . date('Y-m-d') . '.csv"');

        $output = fopen('php://temp', 'r+');
        foreach ($csv as $row) {
            fputcsv($output, $row, ';');
        }
        rewind($output);
        $response->setContent(stream_get_contents($output));
        fclose($output);

        return $response;
    }
}
