<?php

namespace App\Repository;

use App\Entity\SearchConfiguration;
use App\Entity\User;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<SearchConfiguration>
 */
class SearchConfigurationRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, SearchConfiguration::class);
    }

    public function save(SearchConfiguration $entity, bool $flush = true): void
    {
        $this->getEntityManager()->persist($entity);

        if ($flush) {
            $this->getEntityManager()->flush();
        }
    }

    public function remove(SearchConfiguration $entity, bool $flush = true): void
    {
        $this->getEntityManager()->remove($entity);

        if ($flush) {
            $this->getEntityManager()->flush();
        }
    }

    /**
     * Find all configurations for a user
     *
     * @return SearchConfiguration[]
     */
    public function findByUser(User $user): array
    {
        return $this->createQueryBuilder('sc')
            ->andWhere('sc.user = :user')
            ->setParameter('user', $user)
            ->orderBy('sc.createdAt', 'DESC')
            ->getQuery()
            ->getResult();
    }

    /**
     * Find completed configurations for a user
     *
     * @return SearchConfiguration[]
     */
    public function findCompletedByUser(User $user): array
    {
        return $this->createQueryBuilder('sc')
            ->andWhere('sc.user = :user')
            ->andWhere('sc.status = :status')
            ->setParameter('user', $user)
            ->setParameter('status', 'completed')
            ->orderBy('sc.createdAt', 'DESC')
            ->getQuery()
            ->getResult();
    }
}
