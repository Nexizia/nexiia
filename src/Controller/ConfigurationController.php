<?php

namespace App\Controller;

use App\Entity\SearchConfiguration;
use App\Form\CriteriaEditType;
use App\Form\SearchConfigurationType;
use App\Message\AnalyzeDocumentMessage;
use App\Message\SearchProfilesMessage;
use App\Repository\SearchConfigurationRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\File\Exception\FileException;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Messenger\MessageBusInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\String\Slugger\SluggerInterface;

#[Route('/configuration')]
class ConfigurationController extends AbstractController
{
    public function __construct(
        private readonly SearchConfigurationRepository $configRepository,
        private readonly MessageBusInterface $messageBus,
        private readonly SluggerInterface $slugger,
        private readonly string $uploadsDirectory
    ) {
    }

    #[Route('/', name: 'app_configuration_index')]
    public function index(): Response
    {
        $configurations = $this->configRepository->findByUser($this->getUser());

        return $this->render('configuration/index.html.twig', [
            'configurations' => $configurations,
        ]);
    }

    #[Route('/new', name: 'app_configuration_new')]
    public function new(Request $request): Response
    {
        $config = new SearchConfiguration();
        $config->setUser($this->getUser());

        $form = $this->createForm(SearchConfigurationType::class, $config);
        $form->handleRequest($request);

        if ($form->isSubmitted() && $form->isValid()) {
            // Handle file upload
            $uploadedFile = $form->get('sourceFile')->getData();

            if ($uploadedFile) {
                $originalFilename = pathinfo($uploadedFile->getClientOriginalName(), PATHINFO_FILENAME);
                $safeFilename = $this->slugger->slug($originalFilename);
                $newFilename = $safeFilename . '-' . uniqid() . '.' . $uploadedFile->guessExtension();

                try {
                    $uploadedFile->move($this->uploadsDirectory, $newFilename);
                    $config->setSourceFile($newFilename);
                } catch (FileException $e) {
                    $this->addFlash('error', 'Erreur lors de l\'upload du fichier');
                    return $this->redirectToRoute('app_configuration_new');
                }
            }

            // Save configuration
            $this->configRepository->save($config);

            // Dispatch async message for analysis
            $this->messageBus->dispatch(new AnalyzeDocumentMessage($config->getId()));

            $this->addFlash('success', 'Configuration enregistrée. L\'analyse est en cours...');

            return $this->redirectToRoute('app_configuration_status', ['id' => $config->getId()]);
        }

        return $this->render('configuration/new.html.twig', [
            'form' => $form->createView(),
        ]);
    }

    #[Route('/{id}/status', name: 'app_configuration_status')]
    public function status(SearchConfiguration $config): Response
    {
        if ($config->getUser() !== $this->getUser()) {
            throw $this->createAccessDeniedException();
        }

        return $this->render('configuration/status.html.twig', [
            'config' => $config,
        ]);
    }

    #[Route('/{id}/edit-criteria', name: 'app_configuration_edit_criteria')]
    public function editCriteria(Request $request, SearchConfiguration $config): Response
    {
        if ($config->getUser() !== $this->getUser()) {
            throw $this->createAccessDeniedException();
        }

        $form = $this->createForm(CriteriaEditType::class, $config);
        $form->handleRequest($request);

        if ($form->isSubmitted() && $form->isValid()) {
            $this->configRepository->save($config);

            $this->addFlash('success', 'Critères mis à jour avec succès');

            return $this->redirectToRoute('app_configuration_status', ['id' => $config->getId()]);
        }

        return $this->render('configuration/edit_criteria.html.twig', [
            'config' => $config,
            'form' => $form->createView(),
        ]);
    }

    #[Route('/{id}/launch-search', name: 'app_configuration_launch_search', methods: ['POST'])]
    public function launchSearch(SearchConfiguration $config): Response
    {
        if ($config->getUser() !== $this->getUser()) {
            throw $this->createAccessDeniedException();
        }

        if (!$config->isCompleted()) {
            $this->addFlash('error', 'La configuration n\'est pas encore terminée');
            return $this->redirectToRoute('app_configuration_status', ['id' => $config->getId()]);
        }

        // Dispatch async message for profile search
        $this->messageBus->dispatch(new SearchProfilesMessage($config->getId(), 100));

        $this->addFlash('success', 'Recherche de profils lancée...');

        return $this->redirectToRoute('app_profile_index', ['config' => $config->getId()]);
    }

    #[Route('/{id}/delete', name: 'app_configuration_delete', methods: ['POST'])]
    public function delete(Request $request, SearchConfiguration $config): Response
    {
        if ($config->getUser() !== $this->getUser()) {
            throw $this->createAccessDeniedException();
        }

        if ($this->isCsrfTokenValid('delete' . $config->getId(), $request->request->get('_token'))) {
            // Delete uploaded file if exists
            if ($config->getSourceFile()) {
                $filePath = $this->uploadsDirectory . '/' . $config->getSourceFile();
                if (file_exists($filePath)) {
                    unlink($filePath);
                }
            }

            $this->configRepository->remove($config);

            $this->addFlash('success', 'Configuration supprimée');
        }

        return $this->redirectToRoute('app_configuration_index');
    }
}
