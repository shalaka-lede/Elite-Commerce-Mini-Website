$images = @{
    "trench_coat.png" = "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=max&q=80&w=800";
    "leather_bag.png" = "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=max&q=80&w=800";
    "stiletto_heels.png" = "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=max&q=80&w=800";
    "diamond_pendant.png" = "https://images.unsplash.com/photo-1515562141207-7a88fb0ce33e?auto=format&fit=max&q=80&w=800";
    "silk_dress.png" = "https://images.unsplash.com/photo-1539008886427-4688e17385a4?auto=format&fit=max&q=80&w=800";
    "leather_tote.png" = "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=max&q=80&w=800";
    "leather_sneakers.png" = "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=max&q=80&w=800";
    "silver_watch.png" = "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=max&q=80&w=800"
}

$targetDir = "c:\WEB DEVELOPEMENT\EliteCommerce\images"
if (!(Test-Path $targetDir)) {
    New-Item -ItemType Directory -Path $targetDir
}

foreach ($name in $images.Keys) {
    Write-Host "Downloading $name..."
    try {
        Invoke-WebRequest -Uri $images[$name] -OutFile "$targetDir\$name"
        Write-Host "Successfully downloaded $name"
    } catch {
        Write-Host "Failed to download $name"
    }
}
