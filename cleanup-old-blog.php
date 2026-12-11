<?php
// Entfernt alte Blog-Dateien und Skripte

function cleanupOldBlog() {
    echo "🧹 Entferne alte Blog-Dateien...\n\n";
    
    $filesToRemove = [
        'blog.html',
        'blog-fr.html',
        'fix-blog-header.php',
        'add-blog-js.php',
        'remove-onclick.php',
        'sync-blog-headers.php',
        'fix-blog-clickable.php',
        'fix-blog-design.php',
        'create-test-post.php',
        'setup-blog.php',
        'extract-blog.php',
        'ndasi-blog.tar.gz',
        'fix-blog-links.php',
        'fix-main-header.php'
    ];
    
    foreach ($filesToRemove as $file) {
        if (file_exists($file)) {
            unlink($file);
            echo "✅ Entfernt: {$file}\n";
        } else {
            echo "ℹ️ Nicht gefunden: {$file}\n";
        }
    }
    
    // Alte Blog-Verzeichnisse aufräumen falls vorhanden
    $oldBlogDirs = ['blog_old', 'blog_backup'];
    foreach ($oldBlogDirs as $dir) {
        if (is_dir($dir)) {
            // Rekursiv löschen
            $iterator = new RecursiveIteratorIterator(
                new RecursiveDirectoryIterator($dir, RecursiveDirectoryIterator::SKIP_DOTS),
                RecursiveIteratorIterator::CHILD_FIRST
            );
            
            foreach ($iterator as $file) {
                if ($file->isDir()) {
                    rmdir($file->getPathname());
                } else {
                    unlink($file->getPathname());
                }
            }
            rmdir($dir);
            echo "✅ Entfernt: {$dir}/\n";
        }
    }
    
    echo "\n🎉 Aufräumen abgeschlossen!\n";
    echo "📍 Neues Blog-System: https://ndasi.com/blog/\n";
    echo "📱 API-Endpunkt: https://ndasi.com/blog/generate_post.php\n";
}

cleanupOldBlog();
?>
