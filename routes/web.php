<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'Welcome')->name('home');

Route::get('/resume.pdf', function () {
    $lines = [
        ['MYFOLIO - SAMPLE RESUME', 20],
        ['DEMO TEMPLATE - Replace this sample profile with your own details.', 10],
        ['Your Name', 16],
        ['Product Designer & Developer', 12],
        ['PROFILE', 11],
        ['I turn complex ideas into clear, considered digital experiences.', 10],
        ['EXPERIENCE', 11],
        ['Independent product design | 2025 - Present', 10],
        ['Partnering with teams to shape useful digital products.', 10],
        ['SELECTED PROJECT', 11],
        ['Studio - Interactive identity concept | 2024', 10],
        ['SKILLS', 11],
        ['Product design, design systems, prototyping, Vue, React, TypeScript, CSS.', 10],
        ['LEARNING', 11],
        ['Web design and engineering | 2022 - 2023', 10],
    ];

    $escape = static fn (string $text): string => str_replace(['\\', '(', ')'], ['\\\\', '\\(', '\\)'], $text);
    $content = '';
    $y = 744;
    foreach ($lines as [$line, $size]) {
        $content .= sprintf("BT /F1 %d Tf 54 %d Td (%s) Tj ET\n", $size, $y, $escape($line));
        $y -= $size === 20 ? 34 : ($size === 16 ? 30 : ($size === 11 ? 28 : 20));
    }

    $objects = [
        '<< /Type /Catalog /Pages 2 0 R >>',
        '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
        '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
        '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
        '<< /Length '.strlen($content)." >>\nstream\n".$content."endstream",
    ];
    $pdf = "%PDF-1.4\n";
    $offsets = [0];
    foreach ($objects as $index => $object) {
        $offsets[] = strlen($pdf);
        $pdf .= ($index + 1)." 0 obj\n".$object."\nendobj\n";
    }
    $xrefOffset = strlen($pdf);
    $pdf .= "xref\n0 ".(count($objects) + 1)."\n0000000000 65535 f \n";
    foreach (array_slice($offsets, 1) as $offset) {
        $pdf .= sprintf("%010d 00000 n \n", $offset);
    }
    $pdf .= "trailer\n<< /Size ".(count($objects) + 1)." /Root 1 0 R >>\nstartxref\n".$xrefOffset."\n%%EOF";

    return response($pdf, 200, [
        'Content-Type' => 'application/pdf',
        'Content-Disposition' => 'attachment; filename="myfolio-sample-resume.pdf"',
    ]);
})->name('resume.download');

Route::get('/{locale}', function (string $locale) {
    abort_unless(in_array($locale, ['fa', 'en'], true), 404);

    return inertia('Welcome');
})->whereIn('locale', ['fa', 'en'])->name('home.localized');

Route::get('/{locale}/posts/{slug}', function (string $locale, string $slug) {
    abort_unless(in_array($locale, ['fa', 'en'], true), 404);
    abort_unless($slug === 'studio-interactive-identity', 404);

    return inertia('Project/Show', ['locale' => $locale, 'slug' => $slug]);
})->name('posts.show');

Route::middleware(['auth', 'verified', 'cms-admin'])->group(function () {
    Route::inertia('dashboard', 'Dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
