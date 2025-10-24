<?php

namespace App\Repository;

use App\Entity\Interaction;
use App\Entity\Profile;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Interaction>
 */
class InteractionRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Interaction::class);
    }

    public function save(Interaction $entity, bool $flush = true): void
    {
        $this->getEntityManager()->persist($entity);

        if ($flush) {
            $this->getEntityManager()->flush();
        }
    }

    public function remove(Interaction $entity, bool $flush = true): void
    {
        $this->getEntityManager()->remove($entity);

        if ($flush) {
            $this->getEntityManager()->flush();
        }
    }

    /**
     * Find interactions for a profile
     */
    public function findByProfile(Profile $profile): array
    {
        return $this->createQueryBuilder('i')
            ->andWhere('i.profile = :profile')
            ->setParameter('profile', $profile)
            ->orderBy('i.createdAt', 'DESC')
            ->getQuery()
            ->getResult();
    }

    /**
     * Count interactions by type
     */
    public function countByType(): array
    {
        return $this->createQueryBuilder('i')
            ->select('i.type, COUNT(i.id) as count')
            ->groupBy('i.type')
            ->getQuery()
            ->getResult();
    }
}
