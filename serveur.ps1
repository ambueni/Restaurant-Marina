# Serveur local du site Marina Restaurant : http://localhost:3000
# Fermez la fenetre pour l'arreter.
param([int]$Port = 3000, [switch]$SansNavigateur)

$racine = $PSScriptRoot.TrimEnd('\') + '\'
$adresse = "http://localhost:$Port/"
$types = @{
  '.html' = 'text/html; charset=utf-8'; '.css' = 'text/css; charset=utf-8'; '.js' = 'text/javascript; charset=utf-8'
  '.svg' = 'image/svg+xml'; '.png' = 'image/png'; '.jpg' = 'image/jpeg'; '.jpeg' = 'image/jpeg'; '.webp' = 'image/webp'
}

# Avec l'autorisation donnee par autoriser-telephone.cmd, le site repond aussi aux telephones du meme Wi-Fi.
# Sans elle, il repond seulement a cet ordinateur.
$wifi = $true
$serveur = New-Object Net.HttpListener
$serveur.Prefixes.Add("http://+:$Port/")
try { $serveur.Start() } catch {
  $wifi = $false
  $serveur = New-Object Net.HttpListener
  $serveur.Prefixes.Add($adresse)
  try { $serveur.Start() } catch {
    Write-Host "Impossible d'utiliser le port $Port. Le site est peut-etre deja ouvert : essayez $adresse" -ForegroundColor Yellow
    exit 1
  }
}
Write-Host "Site ouvert : $adresse"
if ($wifi) {
  # L'adresse peut changer d'un jour a l'autre : elle est relue a chaque demarrage
  [Net.NetworkInformation.NetworkInterface]::GetAllNetworkInterfaces() |
    Where-Object { $_.NetworkInterfaceType -eq 'Wireless80211' -and $_.OperationalStatus -eq 'Up' -and $_.GetIPProperties().GatewayAddresses.Count } |
    ForEach-Object { $_.GetIPProperties().UnicastAddresses } |
    Where-Object { $_.Address.AddressFamily -eq 'InterNetwork' } |
    ForEach-Object { Write-Host "Telephone   : http://$($_.Address):$Port/" -ForegroundColor Green }
} else { Write-Host "Telephone   : pas autorise. Lancez une fois autoriser-telephone.cmd" }
Write-Host "Modifier    : ${adresse}admin.html"
Write-Host "Fermez cette fenetre pour arreter le site."
if (-not $SansNavigateur) { Start-Process $adresse }

while ($serveur.IsListening) {
  $c = $serveur.GetContext()
  try {
    $chemin = [Uri]::UnescapeDataString($c.Request.Url.AbsolutePath).TrimStart('/')
    if (-not $chemin) { $chemin = 'index.html' }
    $fichier = [IO.Path]::GetFullPath((Join-Path $racine $chemin))
    $type = $types[[IO.Path]::GetExtension($fichier).ToLower()]
    $c.Response.Headers.Add('Cache-Control', 'no-cache')
    $c.Response.Headers.Add('X-Content-Type-Options', 'nosniff')
    # Seuls les fichiers du site, dans ce dossier, sont servis
    if ($type -and $fichier.StartsWith($racine, 'OrdinalIgnoreCase') -and (Test-Path -LiteralPath $fichier -PathType Leaf)) {
      $octets = [IO.File]::ReadAllBytes($fichier)
      $c.Response.ContentType = $type
      $c.Response.ContentLength64 = $octets.Length
      if ($c.Request.HttpMethod -ne 'HEAD') { $c.Response.OutputStream.Write($octets, 0, $octets.Length) }
    } else { $c.Response.StatusCode = 404 }
  } catch { } finally { try { $c.Response.Close() } catch { } }
}
