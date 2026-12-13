const dialog = document.querySelector("dialog");
const body = dialog.querySelector(".modal-body");
const title = document.querySelector("#modal-title");
const art = '<div class="art"><img src="assets/cb2.png" alt="Logo CB2 Transport sur fond bleu nuit"></div>';
const palette = '<div class="palette">' + [["Bleu nuit","#0A1F3C"],["Turquoise","#2EC4B8"],["Jaune","#FFD23E"]].map(([name,hex]) =>
  '<div class="swatch" style="--color:'+hex+'">'+name+'<small>'+hex+'</small></div>').join("") + '</div>';
const previews = {
  logo: ["CB2 Transport", art + '<p>Le turquoise et le jaune se détachent sur le bleu nuit. L’éclair traverse le B et souligne le mot « Transport ».</p>' + palette],
  png: ["Logos PNG", art + '<p><strong>Sur un document blanc</strong>, choisissez le fond bleu nuit. Pour intégrer le logo à une surface déjà bleu nuit, utilisez le fichier transparent.</p><p>Chaque version existe en cinq largeurs, de 320 et 640 px pour vos documents à 1 200, 2 400 et 6 000 px pour vos grands visuels.</p>'],
  profile: ["Photos de profil", '<div class="art round"><img src="assets/cb2.png" alt="Aperçu du logo dans un cercle"></div><p>Les images carrées de 1 080 et 2 048 px sont centrées pour garder le logo entier, même dans une photo de profil ronde. Importez l’image sans zoomer.</p>'],
  vector: ["Fichiers vectoriels", art + '<p>Pour un lettrage de véhicule, une enseigne ou une impression, transmettez le PDF ou le SVG à votre prestataire. Le logo reste net à toute échelle.</p><p>Les deux formats sont fournis sur fond bleu nuit et sur fond transparent.</p>'],
  guide: ["Guide du logo", ["Votre logo au quotidien. Pour vos devis et factures, utilisez le PNG de 640 px sur fond bleu nuit.","Choisir un fichier. PNG pour les documents et le web, images carrées pour les profils, PDF et SVG pour l’impression.","Couleurs et placement. Bleu nuit #0A1F3C, turquoise #2EC4B8, jaune #FFD23E. Conservez les marges et les proportions."].map((alt,i)=>'<img class="paper" src="assets/guide-'+(i+1)+'.webp" alt="Page '+(i+1)+' sur 3. '+alt+'">').join("")],
  invoice: ["Maquette de facture", '<img class="paper" src="assets/facture-1.webp" alt="Spécimen de facture. Logo CB2 Transport en haut à gauche. Document fictif sans valeur comptable. Aucun paiement requis.">'],
  help: ["Contacter Innovision", '<p>Besoin d’un autre format ou d’un conseil pour le marquage d’un véhicule ? Indiquez-nous le support et les dimensions souhaitées.</p><a class="contact" href="mailto:contact@goinnovision.com?subject=CB2%20Transport%20%E2%80%94%20Logo"><svg><use href="#mail"/></svg>contact@goinnovision.com</a>']
};
document.querySelectorAll("[data-view]").forEach(button => button.addEventListener("click", () => {
  const [label, html] = previews[button.dataset.view];
  title.textContent = label;
  body.innerHTML = html;
  dialog.showModal();
  dialog.scrollTop = 0;
}));
dialog.querySelector(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  if (e.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
});
if (window.cb2Transfer) {
  const url = new URL(window.cb2Transfer);
  if (url.protocol === "https:" && /^(we\.tl|([a-z0-9-]+\.)*wetransfer\.com)$/.test(url.hostname)) {
    const link = document.querySelector("#transfer");
    link.href = url.href;
    link.hidden = false;
    document.querySelector("#preview").hidden = true;
    document.querySelector("#status").textContent = "ZIP · 616 Ko · 18 fichiers via WeTransfer";
  }
}
