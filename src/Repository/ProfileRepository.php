<?php

namespace App\Repository;

use App\Entity\Profile;
use App\Entity\SearchConfiguration;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\ORM\QueryBuilder;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Profile>
 */
class ProfileRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Profile::class);
    }

    public function save(Profile $entity, bool $flush = true): void
    {
        $this->getEntityManager()->persist($entity);

        if ($flush) {
            $this->getEntityManager()->flush();
        }
    }

    public function remove(Profile $entity, bool $flush = true): void
    {
        $this->getEntityManager()->remove($entity);

        if ($flush) {
            $this->getEntityManager()->flush();
        }
    }

    /**
     * Create a query builder with common filters
     */
    public function createFilteredQueryBuilder(array $filters = []): QueryBuilder
    {
        $qb = $this->createQueryBuilder('p')
            ->leftJoin('p.searchConfiguration', 'sc');

        if (!empty($filters['search'])) {
            $qb->andWhere('p.nom LIKE :search OR p.prenom LIKE :search OR p.entreprise LIKE :search OR p.poste LIKE :search')
                ->setParameter('search', '%' . $filters['search'] . '%');
        }

        if (!empty($filters['status'])) {
            $qb->andWhere('p.status = :status')
                ->setParameter('status', $filters['status']);
        }

        if (!empty($filters['secteur'])) {
            $qb->andWhere('p.secteur LIKE :secteur')
                ->setParameter('secteur', '%' . $filters['secteur'] . '%');
        }

        if (!empty($filters['localisation'])) {
            $qb->andWhere('p.localisation LIKE :localisation')
                ->setParameter('localisation', '%' . $filters['localisation'] . '%');
        }

        if (isset($filters['scoreMin'])) {
            $qb->andWhere('p.score >= :scoreMin')
                ->setParameter('scoreMin', $filters['scoreMin']);
        }

        if (isset($filters['scoreMax'])) {
            $qb->andWhere('p.score <= :scoreMax')
                ->setParameter('scoreMax', $filters['scoreMax']);
        }

        if (!empty($filters['configurationId'])) {
            $qb->andWhere('sc.id = :configId')
                ->setParameter('configId', $filters['configurationId']);
        }

        // Default ordering
        $orderBy = $filters['orderBy'] ?? 'score';
        $orderDirection = $filters['orderDirection'] ?? 'DESC';
        $qb->orderBy('p.' . $orderBy, $orderDirection);

        return $qb;
    }

    /**
     * Count profiles by status
     */
    public function countByStatus(SearchConfiguration $config = null): array
    {
        $qb = $this->createQueryBuilder('p')
            ->select('p.status, COUNT(p.id) as count')
            ->groupBy('p.status');

        if ($config) {
            $qb->andWhere('p.searchConfiguration = :config')
                ->setParameter('config', $config);
        }

        $results = $qb->getQuery()->getResult();

        $counts = [
            'nouveau' => 0,
            'contacte' => 0,
            'engage' => 0,
            'qualifie' => 0,
            'rejete' => 0,
        ];

        foreach ($results as $result) {
            $counts[$result['status']] = (int) $result['count'];
        }

        return $counts;
    }

    /**
     * Get average score
     */
    public function getAverageScore(SearchConfiguration $config = null): float
    {
        $qb = $this->createQueryBuilder('p')
            ->select('AVG(p.score) as avgScore');

        if ($config) {
            $qb->andWhere('p.searchConfiguration = :config')
                ->setParameter('config', $config);
        }

        $result = $qb->getQuery()->getSingleScalarResult();

        return round((float) $result, 2);
    }

    /**
     * Get profiles grouped by sector
     */
    public function countBySecteur(SearchConfiguration $config = null): array
    {
        $qb = $this->createQueryBuilder('p')
            ->select('p.secteur, COUNT(p.id) as count')
            ->groupBy('p.secteur')
            ->orderBy('count', 'DESC')
            ->setMaxResults(10);

        if ($config) {
            $qb->andWhere('p.searchConfiguration = :config')
                ->setParameter('config', $config);
        }

        return $qb->getQuery()->getResult();
    }

    /**
     * Get profiles created per month
     */
    public function countByMonth(int $months = 12): array
    {
        $qb = $this->createQueryBuilder('p')
            ->select("DATE_FORMAT(p.createdAt, '%Y-%m') as month, COUNT(p.id) as count")
            ->groupBy('month')
            ->orderBy('month', 'ASC')
            ->setMaxResults($months);

        return $qb->getQuery()->getResult();
    }

    /**
     * Get top profiles by score
     */
    public function findTopProfiles(int $limit = 10, SearchConfiguration $config = null): array
    {
        $qb = $this->createQueryBuilder('p')
            ->orderBy('p.score', 'DESC')
            ->setMaxResults($limit);

        if ($config) {
            $qb->andWhere('p.searchConfiguration = :config')
                ->setParameter('config', $config);
        }

        return $qb->getQuery()->getResult();
    }
}
