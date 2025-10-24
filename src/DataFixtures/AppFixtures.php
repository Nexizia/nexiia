<?php

namespace App\DataFixtures;

use App\Entity\Interaction;
use App\Entity\Profile;
use App\Entity\SearchConfiguration;
use App\Entity\User;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;
use Faker\Factory;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;

class AppFixtures extends Fixture
{
    private const PROFILES_COUNT = 500;

    public function __construct(
        private readonly UserPasswordHasherInterface $passwordHasher
    ) {
    }

    public function load(ObjectManager $manager): void
    {
        $faker = Factory::create('fr_FR');

        // Create demo user
        $user = new User();
        $user->setEmail('demo@gorillias.com');
        $user->setFirstName('Hervé');
        $user->setLastName('Gorillias');
        $user->setCompany('Gorillias');
        $user->setPassword($this->passwordHasher->hashPassword($user, 'demo123'));
        $user->setRoles(['ROLE_USER']);

        $manager->persist($user);

        // Create a sample configuration
        $config = new SearchConfiguration();
        $config->setUser($user);
        $config->setSourceType('pdf');
        $config->setSourceFile('sample-criteria.pdf');
        $config->setExperienceMin(5);
        $config->setBudgetMin('100000');
        $config->setSecteur('Restauration');
        $config->setLocalisation('Île-de-France');
        $config->setStatus('completed');
        $config->setExtractedCriteria([
            'experience' => 5,
            'budget' => 100000,
            'secteur' => 'Restauration',
            'localisation' => 'Île-de-France',
        ]);

        $manager->persist($config);

        // Job titles for franchisees
        $jobTitles = [
            'Directeur Commercial',
            'Chef d\'Entreprise',
            'Directeur Régional',
            'Responsable Développement',
            'Gérant',
            'Entrepreneur',
            'Directeur des Opérations',
            'Business Developer',
            'Manager',
            'Consultant',
        ];

        // Sectors
        $sectors = [
            'Restauration', 'Restauration rapide', 'Commerce', 'Services',
            'Immobilier', 'Automobile', 'Beauté', 'Santé', 'Formation',
            'Hôtellerie', 'Retail', 'Distribution', 'Nettoyage',
        ];

        // French regions and cities
        $locations = [
            'Paris', 'Lyon', 'Marseille', 'Toulouse', 'Nice', 'Nantes',
            'Strasbourg', 'Montpellier', 'Bordeaux', 'Lille', 'Rennes',
            'Reims', 'Le Havre', 'Saint-Étienne', 'Toulon', 'Grenoble',
            'Dijon', 'Angers', 'Nîmes', 'Villeurbanne', 'Clermont-Ferrand',
        ];

        // Interaction types and templates
        $interactionTypes = ['email', 'phone', 'linkedin', 'meeting', 'note'];
        $interactionContents = [
            'email' => [
                'Premier contact pour présenter l\'opportunité de franchise',
                'Envoi de la documentation complète sur la franchise',
                'Réponse aux questions techniques sur le concept',
            ],
            'phone' => [
                'Discussion sur le profil et l\'expérience du candidat',
                'Présentation détaillée du concept et des conditions',
                'Point de suivi suite à l\'envoi de la documentation',
            ],
            'linkedin' => [
                'Premier contact via LinkedIn pour échanger sur le projet',
                'Message de suivi suite à la visite du profil',
            ],
            'meeting' => [
                'Rendez-vous au siège pour présentation détaillée',
                'Visite d\'un point de vente existant',
                'Réunion de qualification du projet',
            ],
            'note' => [
                'Candidat très motivé, profil intéressant',
                'À recontacter dans 2 mois',
                'Budget confirmé, expérience solide',
            ],
        ];

        $results = [
            'Intéressé, souhaite plus d\'informations',
            'Demande de rappel la semaine prochaine',
            'Budget à valider',
            'Très motivé, rendez-vous programmé',
            'Pas disponible pour le moment',
        ];

        // Generate 500 profiles
        $profiles = [];
        for ($i = 0; $i < self::PROFILES_COUNT; $i++) {
            $profile = new Profile();
            $profile->setSearchConfiguration($config);
            $profile->setSourceId('LI-' . $faker->unique()->numberBetween(100000, 999999));
            $profile->setPrenom($faker->firstName());
            $profile->setNom($faker->lastName());
            $profile->setPoste($faker->randomElement($jobTitles));
            $profile->setEntreprise($faker->company());
            $profile->setLocalisation($faker->randomElement($locations));
            $profile->setExperience($faker->numberBetween(2, 25));
            $profile->setSecteur($faker->randomElement($sectors));
            $profile->setBudget((string) $faker->numberBetween(50000, 500000));
            $profile->setEmail($faker->email());
            $profile->setPhone($faker->phoneNumber());
            $profile->setLinkedinUrl('https://linkedin.com/in/' . $faker->userName());

            // Random score (will be recalculated by scoring service)
            $score = $faker->numberBetween(30, 95);
            $profile->setScore($score);

            // Status based on score (simulate realistic funnel)
            $rand = $faker->numberBetween(1, 100);
            if ($score >= 80) {
                if ($rand <= 40) $profile->setStatus('qualifie');
                elseif ($rand <= 70) $profile->setStatus('engage');
                elseif ($rand <= 90) $profile->setStatus('contacte');
                else $profile->setStatus('nouveau');
            } elseif ($score >= 60) {
                if ($rand <= 20) $profile->setStatus('engage');
                elseif ($rand <= 50) $profile->setStatus('contacte');
                else $profile->setStatus('nouveau');
            } else {
                if ($rand <= 30) $profile->setStatus('contacte');
                elseif ($rand <= 40) $profile->setStatus('rejete');
                else $profile->setStatus('nouveau');
            }

            // Suggested action based on score
            $profile->setSuggestedAction(
                $score >= 85 ? 'Appel téléphonique prioritaire' :
                ($score >= 75 ? 'Message LinkedIn personnalisé' :
                ($score >= 60 ? 'Email de présentation' : 'Suivi différé'))
            );

            if ($profile->getStatus() !== 'nouveau') {
                $profile->setLastContactDate($faker->dateTimeBetween('-60 days', 'now'));
            }

            $manager->persist($profile);
            $profiles[] = $profile;

            // Add some interactions for contacted profiles
            if (in_array($profile->getStatus(), ['contacte', 'engage', 'qualifie']) && $faker->boolean(60)) {
                $numInteractions = $faker->numberBetween(1, 3);

                for ($j = 0; $j < $numInteractions; $j++) {
                    $interaction = new Interaction();
                    $interaction->setProfile($profile);
                    $interaction->setCreatedBy($user);

                    $type = $faker->randomElement($interactionTypes);
                    $interaction->setType($type);
                    $interaction->setContenu($faker->randomElement($interactionContents[$type]));

                    if ($faker->boolean(70)) {
                        $interaction->setResultat($faker->randomElement($results));
                    }

                    $manager->persist($interaction);
                }
            }
        }

        $manager->flush();

        echo "\n✅ Created:\n";
        echo "  - 1 demo user (demo@gorillias.com / demo123)\n";
        echo "  - 1 search configuration\n";
        echo "  - " . self::PROFILES_COUNT . " simulated profiles\n";
        echo "  - Interactions for qualified profiles\n\n";
    }
}
