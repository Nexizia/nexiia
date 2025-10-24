<?php

namespace App\Form;

use App\Entity\SearchConfiguration;
use Symfony\Component\Form\AbstractType;
use Symfony\Component\Form\Extension\Core\Type\ChoiceType;
use Symfony\Component\Form\Extension\Core\Type\FileType;
use Symfony\Component\Form\Extension\Core\Type\IntegerType;
use Symfony\Component\Form\Extension\Core\Type\MoneyType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\Extension\Core\Type\UrlType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\OptionsResolver\OptionsResolver;
use Symfony\Component\Validator\Constraints\File;
use Symfony\Component\Validator\Constraints\NotBlank;

class SearchConfigurationType extends AbstractType
{
    public function buildForm(FormBuilderInterface $builder, array $options): void
    {
        $builder
            ->add('sourceType', ChoiceType::class, [
                'label' => 'Type de source',
                'choices' => [
                    'Fichier PDF' => 'pdf',
                    'Fichier CSV' => 'csv',
                    'URL' => 'url',
                ],
                'placeholder' => 'Choisissez un type de source',
                'attr' => ['class' => 'form-select'],
                'constraints' => [
                    new NotBlank(['message' => 'Veuillez sélectionner un type de source']),
                ],
            ])
            ->add('sourceFile', FileType::class, [
                'label' => 'Fichier (PDF ou CSV)',
                'mapped' => false,
                'required' => false,
                'attr' => [
                    'class' => 'form-control',
                    'accept' => '.pdf,.csv',
                ],
                'constraints' => [
                    new File([
                        'maxSize' => '10M',
                        'mimeTypes' => [
                            'application/pdf',
                            'application/x-pdf',
                            'text/csv',
                            'text/plain',
                        ],
                        'mimeTypesMessage' => 'Veuillez uploader un fichier PDF ou CSV valide',
                    ])
                ],
            ])
            ->add('sourceUrl', UrlType::class, [
                'label' => 'URL du document',
                'required' => false,
                'attr' => [
                    'class' => 'form-control',
                    'placeholder' => 'https://example.com/document.pdf',
                ],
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
