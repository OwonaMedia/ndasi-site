<?php
declare(strict_types=1);

/**
 * Shared SEO / GEO helpers for NDASI (JSON-LD, canonical, hreflang, OG).
 * Include from PHP pages only — blocked from direct web access via .htaccess.
 */

function ndasi_seo_site_base(): string
{
    return 'https://ndasi.com';
}

function ndasi_seo_abs(string $path): string
{
    if ($path === '') {
        return ndasi_seo_site_base() . '/';
    }
    if (strpos($path, 'http://') === 0 || strpos($path, 'https://') === 0) {
        return $path;
    }
    return ndasi_seo_site_base() . '/' . ltrim($path, '/');
}

function ndasi_seo_json_ld(array $data): string
{
    $json = json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP);
    if ($json === false) {
        return '';
    }
    return '<script type="application/ld+json">' . $json . '</script>' . "\n";
}

/** @return array<string,mixed> */
function ndasi_seo_organization(): array
{
    return [
        '@context' => 'https://schema.org',
        '@type' => ['Organization', 'LocalBusiness'],
        '@id' => ndasi_seo_site_base() . '/#organization',
        'name' => 'Ndasi',
        'alternateName' => 'NDASI',
        'url' => ndasi_seo_site_base() . '/',
        'logo' => ndasi_seo_abs('NDASI_Logo_MASTER.PNG'),
        'image' => ndasi_seo_abs('NDASI_Logo_MASTER.PNG'),
        'description' => 'Premium cement blocks, interlocking pavers and stabilised earth blocks (SEB/CSEB) manufactured in Yaoundé, Cameroon.',
        'email' => 'info@ndasi.com',
        'telephone' => '+237-6-51-32-25-91',
        'address' => [
            '@type' => 'PostalAddress',
            'streetAddress' => 'Ndasi Factory Complex, Mvan / Entrée Complexe Beac',
            'addressLocality' => 'Yaoundé',
            'addressCountry' => 'CM',
        ],
        'geo' => [
            '@type' => 'GeoCoordinates',
            'addressCountry' => 'CM',
        ],
        'areaServed' => [
            '@type' => 'Country',
            'name' => 'Cameroon',
        ],
        'sameAs' => [
            'https://www.facebook.com/ndasi.inc/',
            'https://www.instagram.com/ndasi_com/',
            'https://salomonowona.com',
        ],
        'contactPoint' => [
            [
                '@type' => 'ContactPoint',
                'contactType' => 'sales',
                'email' => 'info@ndasi.com',
                'telephone' => '+237-6-51-32-25-91',
                'availableLanguage' => ['English', 'French'],
            ],
        ],
    ];
}

/** @return array<string,mixed> */
function ndasi_seo_person_author(): array
{
    return [
        '@type' => 'Person',
        '@id' => 'https://salomonowona.com/#person',
        'name' => 'Salomon F. Owona',
        'url' => 'https://salomonowona.com',
        'image' => ndasi_seo_abs('Salomon_Owona_author.png'),
    ];
}

/**
 * @param list<array{name:string,text:string}> $faqs
 * @return array<string,mixed>
 */
function ndasi_seo_faqpage(array $faqs): array
{
    $entities = [];
    foreach ($faqs as $faq) {
        $entities[] = [
            '@type' => 'Question',
            'name' => $faq['name'],
            'acceptedAnswer' => [
                '@type' => 'Answer',
                'text' => $faq['text'],
            ],
        ];
    }
    return [
        '@context' => 'https://schema.org',
        '@type' => 'FAQPage',
        'mainEntity' => $entities,
    ];
}

/** @return list<array<string,mixed>> */
function ndasi_seo_product_list(string $lang): array
{
    $isFr = $lang === 'fr';
    $productsUrl = $isFr ? 'products-fr.html' : 'products.html';
    $csebUrl = 'cseb-blocks.html';
    return [
        [
            '@type' => 'Product',
            'name' => $isFr ? 'Bloc creux 400×150×200 mm' : 'Hollow block 400×150×200 mm',
            'description' => $isFr
                ? 'Bloc creux calibré pour murs résidentiels et clôtures à Yaoundé. Tolérance dimensionnelle serrée pour joints fins.'
                : 'Calibrated hollow cement block for residential walls and compounds in Yaoundé. Tight dimensional tolerance for thin joints.',
            'image' => ndasi_seo_abs('400x150x200.jpg'),
            'brand' => ['@type' => 'Brand', 'name' => 'Ndasi'],
            'url' => ndasi_seo_abs($productsUrl),
            'manufacturer' => ['@id' => ndasi_seo_site_base() . '/#organization'],
        ],
        [
            '@type' => 'Product',
            'name' => $isFr ? 'Pavés béton autobloquants' : 'Interlocking concrete pavers',
            'description' => $isFr
                ? 'Pavés pour allées, cours et espaces publics. Prévoir base compactée et drainage avant la saison des pluies.'
                : 'Interlocking pavers for driveways, courtyards and public spaces. Plan compacted base and drainage before the rainy season.',
            'image' => ndasi_seo_abs('pavers_all.jpg'),
            'brand' => ['@type' => 'Brand', 'name' => 'Ndasi'],
            'url' => ndasi_seo_abs($productsUrl),
            'manufacturer' => ['@id' => ndasi_seo_site_base() . '/#organization'],
        ],
        [
            '@type' => 'Product',
            'name' => $isFr ? 'Blocs de terre stabilisée (BTS/SEB)' : 'Stabilised Earth Blocks (SEB/CSEB)',
            'description' => $isFr
                ? 'Blocs compressés à partir de sol local et faible liant — bonne inertie thermique sous climat tropical camerounais.'
                : 'Hydraulically compressed blocks from local soil and a small binder share — strong thermal mass for tropical Cameroon.',
            'image' => ndasi_seo_abs('product-jpeg-500x500.webp'),
            'brand' => ['@type' => 'Brand', 'name' => 'Ndasi'],
            'url' => ndasi_seo_abs($csebUrl),
            'manufacturer' => ['@id' => ndasi_seo_site_base() . '/#organization'],
        ],
    ];
}

/**
 * Head tags: description, canonical, hreflang, OG, Twitter, optional markdown alternate.
 */
function ndasi_seo_head_meta(
    string $lang,
    string $title,
    string $description,
    string $canonicalPath,
    string $enPath,
    string $frPath,
    string $ogImage = 'NDASI_Logo_MASTER.PNG',
    string $ogType = 'website',
    string $markdownPath = ''
): string {
    if (!function_exists('ndasi_h')) {
        require_once __DIR__ . '/ndasi_layout.php';
    }
    $canonical = ndasi_seo_abs($canonicalPath);
    $en = ndasi_seo_abs($enPath);
    $fr = ndasi_seo_abs($frPath);
    $img = ndasi_seo_abs($ogImage);
    $locale = $lang === 'fr' ? 'fr_FR' : 'en_US';
    $localeAlt = $lang === 'fr' ? 'en_US' : 'fr_FR';
    $out = '';
    $out .= '<meta name="description" content="' . ndasi_h($description) . '">' . "\n";
    $out .= '<link rel="canonical" href="' . ndasi_h($canonical) . '">' . "\n";
    $out .= '<link rel="alternate" hreflang="en" href="' . ndasi_h($en) . '">' . "\n";
    $out .= '<link rel="alternate" hreflang="fr" href="' . ndasi_h($fr) . '">' . "\n";
    $out .= '<link rel="alternate" hreflang="x-default" href="' . ndasi_h($en) . '">' . "\n";
    if ($markdownPath !== '') {
        $out .= '<link rel="alternate" type="text/markdown" href="' . ndasi_h(ndasi_seo_abs($markdownPath)) . '">' . "\n";
    }
    $out .= '<link rel="describedby" href="' . ndasi_h(ndasi_seo_abs('llms.txt')) . '">' . "\n";
    $out .= '<meta property="og:type" content="' . ndasi_h($ogType) . '">' . "\n";
    $out .= '<meta property="og:site_name" content="Ndasi">' . "\n";
    $out .= '<meta property="og:locale" content="' . ndasi_h($locale) . '">' . "\n";
    $out .= '<meta property="og:locale:alternate" content="' . ndasi_h($localeAlt) . '">' . "\n";
    $out .= '<meta property="og:title" content="' . ndasi_h($title) . '">' . "\n";
    $out .= '<meta property="og:description" content="' . ndasi_h($description) . '">' . "\n";
    $out .= '<meta property="og:url" content="' . ndasi_h($canonical) . '">' . "\n";
    $out .= '<meta property="og:image" content="' . ndasi_h($img) . '">' . "\n";
    $out .= '<meta name="twitter:card" content="summary_large_image">' . "\n";
    $out .= '<meta name="twitter:title" content="' . ndasi_h($title) . '">' . "\n";
    $out .= '<meta name="twitter:description" content="' . ndasi_h($description) . '">' . "\n";
    $out .= '<meta name="twitter:image" content="' . ndasi_h($img) . '">' . "\n";
    return $out;
}

/**
 * Build static head SEO HTML (for embedding in .html files without PHP).
 */
function ndasi_seo_static_bundle(
    string $lang,
    string $title,
    string $description,
    string $canonicalPath,
    string $enPath,
    string $frPath,
    string $ogImage = 'NDASI_Logo_MASTER.PNG',
    array $extraGraphs = [],
    string $markdownPath = ''
): string {
    $html = ndasi_seo_head_meta($lang, $title, $description, $canonicalPath, $enPath, $frPath, $ogImage, 'website', $markdownPath);
    $html .= ndasi_seo_json_ld(ndasi_seo_organization());
    foreach ($extraGraphs as $graph) {
        $html .= ndasi_seo_json_ld($graph);
    }
    return $html;
}
