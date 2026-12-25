# A lancer une seule fois : permet aux telephones du meme Wi-Fi d'ouvrir le site (port 3000).
# Pour annuler, dans PowerShell en administrateur :
#   netsh http delete urlacl url=http://+:3000/
#   Remove-NetFirewallRule -Name MarinaSite3000
param([string]$Utilisateur = "$env:USERDOMAIN\$env:USERNAME")

$admin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
if (-not $admin) {
  Start-Process powershell -Verb RunAs -ArgumentList "-NoProfile -ExecutionPolicy Bypass -File `"$PSCommandPath`" -Utilisateur `"$Utilisateur`""
  exit
}

# 1. Cet utilisateur peut ouvrir le port 3000 sur le reseau
netsh http delete urlacl url=http://+:3000/ | Out-Null
netsh http add urlacl url=http://+:3000/ user="$Utilisateur"

# 2. Le pare-feu laisse passer le port 3000, seulement sur un reseau prive et depuis le meme reseau
Remove-NetFirewallRule -Name MarinaSite3000 -ErrorAction SilentlyContinue
New-NetFirewallRule -Name MarinaSite3000 -DisplayName 'Marina Restaurant - site local (3000)' -Direction Inbound -Action Allow -Protocol TCP -LocalPort 3000 -Profile Private -RemoteAddress LocalSubnet | Out-Null

Write-Host "Termine. Fermez la fenetre du site, puis relancez demarrer."
Start-Sleep -Seconds 4
