#!/usr/bin/env php
<?php
declare(strict_types=1);

/**
 * Rebuild messenger_knowledge.json hints from local HTML (supplemental).
 * Keeps curated product/topic structure; refreshes about snippets from pages.
 */
$root = dirname(__DIR__);
$out = $root . '/messenger_knowledge.json';
$base = is_file($out) ? json_decode((string)file_get_contents($out), true) : [];
if (!is_array($base)) {
    $base = [];
}

function plain_from_html(string $path, int $max = 600): string
{
    if (!is_file($path)) {
        return '';
    }
    $html = (string)file_get_contents($path);
    $html = preg_replace('/<script[\s\S]*?<\/script>/i', ' ', $html) ?? $html;
    $html = preg_replace('/<style[\s\S]*?<\/style>/i', ' ', $html) ?? $html;
    $text = trim(preg_replace('/\s+/', ' ', strip_tags($html)) ?? '');
    return mb_substr($text, 0, $max);
}

$enAbout = plain_from_html($root . '/about.html', 500);
$frAbout = plain_from_html($root . '/about-fr.html', 500);
if ($enAbout !== '') {
    $base['company']['en']['about_page_excerpt'] = $enAbout;
}
if ($frAbout !== '') {
    $base['company']['fr']['about_page_excerpt'] = $frAbout;
}
$base['updated_at'] = gmdate('Y-m-d');

file_put_contents(
    $out,
    json_encode($base, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n"
);
echo "Wrote {$out}\n";
