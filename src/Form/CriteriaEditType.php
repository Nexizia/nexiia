<?php

namespace App\Form;

use App\Entity\SearchConfiguration;
use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\IntegerType;
use Symfony\Component\Form\Extension\Core\Type\MoneyType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\OptionsResolver\OptionsResolver;
use Symfony\Component\Validator\Constraints\NotBlank;
use Symfony\Component\Validator\Constraints\Range;

class CriteriaEditType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder
            ->add('experienceMin', IntegerType::class, [
                'label' => 'Expérience minimum (années)',
                'attr' => [
                    'class' => 'form-control',
                    'min' => 0,
                    'max' => 50,
                    'placeholder' => '5',
                ],
                'constraints' => [
                    new NotBlank(['message' => 'L\'expérience minimum est requise']),
                    new Range([
                        'min' => 0,
                        'max' => 50,
                        'notInRangeMessage' => 'L\'expérience doit être entre {{ min }} et {{ max }} ans',
                    ]),
                ],
            ])
            ->add('budgetMin', MoneyType::class, [
                'label' => 'Budget minimum (€)',
                'currency' => 'EUR',
                'attr' => [
                    'class' => 'form-control',
                    'placeholder' => '100000',
                ],
                'constraints' => [
                    new NotBlank(['message' => 'Le budget minimum est requis']),
                    new Range([
                        'min' => 10000,
                        'max' => 10000000,
                        'notInRangeMessage' => 'Le budget doit être entre {{ min }}€ et {{ max }}€',
                    ]),
                ],
            ])
            ->add('secteur', TextType::class, [
                'label' => 'Secteur d\'activité',
                'attr' => [
                    'class' => 'form-control',
                    'placeholder' => 'Restauration, Commerce, Services...',
                ],
                'required' => false,
            ])
            ->add('localisation', TextType::class, [
                'label' => 'Localisation',
                'attr' => [
                    'class' => 'form-control',
                    'placeholder' => 'Paris, Île-de-France, France...',
                ],
                'required' => false,
            ])
        ;
    }

    public function configureOptions(OptionsResolver $resolver): void
    {
        $resolver->setDefaults([
            'data_class' => SearchConfiguration::class,
        ]);
    }
}
