/* Aide Québec — logos sourced from organization websites, not endorsements. */
(function(){
"use strict";
const logos=Object.freeze({
  "lappui.org": "https://www.lappui.org/static/img/Logo_SiteWeb-01.svg",
  "petitsfreres.ca": "https://petitsfreres.ca/wp-content/uploads/2022/09/pf-mobile-logo.png",
  "caap.quebec": "https://caap.quebec/wp-content/uploads/2024/03/caap-logo.png",
  "cabhull.org": "https://cabhull.org/wp-content/uploads/2019/09/CABH_logo_couleur_tranps-w300-h74.png",
  "parkinsonquebec.ca": "https://parkinsonquebec.ca/images/logo-Parkinson-Quebec.svg",
  "parkinsonoutaouais.com": "https://parkinsonoutaouais.com/wp-content/uploads/2026/06/LOGO_Parkinson.svg",
  "transcollines.ca": "https://transcollines.ca/uploads/Desktop_479ba6cd8f.svg",
  "amicale.ca": "https://amicale.ca/wp-content/uploads/2025/11/crbst_LogoOfficiel_Amicale-trspt-1.png",
  "exo.quebec": "https://exo.quebec/uploads/logos/Logo-exo.svg",
  "popotes.org": "https://www.popotes.org/wp-content/uploads/2025/09/POP_Principal-couleur-1-300x178.jpg",
  "cabdurivage.org": "https://cabdurivage.org/wp-content/uploads/2023/09/CAB-logo-coul-300x175.png",
  "cabsherbrooke.org": "https://cabsherbrooke.org/wp-content/uploads/2025/05/cabs_logo-rgb.svg",
  "benevolern.com": "https://benevolern.com/client_file/themes/logos/logo_tag.jpg?rand=500105",
  "benevolatlaval.qc.ca": "https://benevolatlaval.qc.ca/wp-content/themes/module_base/assets/images/logo-laval.png",
  "parkinsonbsl.ca": "https://parkinsonbsl.ca/wp-content/uploads/2023/08/logo-parkinson-BSL-221x300.png",
  "alzheimerslsj.com": "https://www.alzheimerslsj.com/wp-content/uploads/2020/02/LOGO-SAS-1.jpg",
  "alzheimergranby.ca": "https://www.alzheimergranby.ca/wp-content/uploads/2025/02/Logo-SABMHY-1.webp",
  "parkinsonestrie.org": "https://parkinsonestrie.org/wp-content/themes/NGV/assets/src/img/logo-min.svg",
  "cabgatineau.com": "https://cabgatineau.com/client_file/themes/logos/logo_tag.png",
  "cabacces.ca": "https://www.cabacces.ca/client_file/themes/logos/logo_tag.jpg",
  "sto.ca": "https://www.sto.ca/site/assets/files/1042/sto_logo.svg",
  "procheaidance.quebec": "https://procheaidance.quebec/wp-content/uploads/2026/04/logopaqc-header.svg",
  "revenuquebec.ca": "https://www.revenuquebec.ca/_assets/2de4d468cde668d9af75f4a7863e2331/Images/logo.svg?1796225348",
  "stm.info": "https://www.stm.info/img/logo_stm_chevrons.svg",
  "alzheimermontreal.ca": "https://alzheimermontreal.ca/wp-content/uploads/2025/04/FR-Logo45-droite-300x49.png",
  "alzheimerlaurentides.com": "https://alzheimerlaurentides.com/wp-content/uploads/2024/12/cropped-cropped-logo-300x82.jpg",
  "alzheimerchap.qc.ca": "https://alzheimerchap.qc.ca/includes/images/logo-small3v2.jpg",
  "repit-ressource.com": "https://repit-ressource.com/wp-content/uploads/2021/01/logo-principal.svg",
  "amelys.ca": "https://amelys.ca/wp-content/uploads/2023/05/logo-couleur-fr-300x87.png",
  "groupewecare.ca": "https://www.groupewecare.ca/wp-content/uploads/2025/08/groupewecare-logo-696-696.webp",
  "cabquebec.org": "https://cabquebec.org/wp-content/uploads/2026/03/logocab-05-300x120.png",
  "cabmtl-nord.org": "https://cabmtl-nord.org/wp-content/uploads/2023/03/Logo-CAB.png",
  "cabgranby.ca": "https://www.cabgranby.ca/wp-content/uploads/2024/03/LOGO-CABG-480x240.png",
  "cabhsm.org": "https://cabhsm.org/client_file/themes/logos/logo_tag.png?rand=606486",
  "cabportcartier.com": "https://cabportcartier.com/client_file/themes/logos/logo_tag.png",
  "lenordest.org": "https://static.wixstatic.com/media/1deee5_b868421ee71a4107b6e424da61b67d7c~mv2.png/v1/fill/w_157,h_68,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/nordest%20petit_sans%20bas.png",
  "cabdesiles.com": "https://cabdesiles.com/client_file/themes/logos/logo_tag.png?rand=617746",
  "cabmatapedia.com": "https://cabmatapedia.com/client_file/themes/logos/logo_tag.png?rand=768950",
  "cabdesmoulins.org": "https://cabdesmoulins.org/client_file/themes/logos/logo_tag.png?rand=817253",
  "cabmrclassomption.com": "https://cabmrclassomption.com/client_file/themes/logos/logo_tag.png?rand=399650",
  "cabartisans.org": "https://cabartisans.org/images/logo@2x.png",
  "cab-laurentides.org": "https://static.wixstatic.com/media/eafb44_9207a30c9b5d4137918c236475ea1117~mv2.png/v1/fill/w_300,h_206,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/cabl%20transparent.png",
  "cabvr.org": "https://cabvr.org/wp-content/uploads/2019/12/LOGO-CABVR-web.png",
  "cabtemis.org": "https://cabtemis.org/wp-content/uploads/2022/11/cab_temiscouata.png",
  "benevolealma.com": "https://cdn.prod.website-files.com/65429dace3092b5421a8a801/6a0da60062e84fb7a023a2aa_CABL_logos_cabl-logo-principal-creme-de-menthe-p-500.png",
  "actionbenevole.ca": "https://www.actionbenevole.ca/client_file/themes/logos/logo_tag.png",
  "cablsp.com": "https://static.wixstatic.com/media/67349f_481667aecac242f195ebb2cad1692ea5~mv2.png/v1/fill/w_409,h_121,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/CAB_LOGO-2025_Long%20RGB.png",
  "cancerquebec.ca": "https://cancerquebec.ca/wp-content/uploads/2022/09/logo_fqc_pos_cmyk.png",
  "accordailles.org": "https://accordailles.org/wp-content/uploads/2022/01/cropped-Logo-Accordailles-2.gif",
  "cemarigot.com": "https://cemarigot.com/owebo-votresite/sites/default/files/styles/max_325x325/public/images/logo-CEM_RVB_carre.jpg?itok=spIWoFNG",
  "bonjouraujourdhui.ca": "https://bonjouraujourdhui.ca/wp-content/uploads/2026/08/WebsiteTopBanner-300x51.png",
  "caberable.org": "https://caberable.org/client_file/themes/logos/logo_tag.png?rand=993485",
  "caapjamesie.com": "https://caapjamesie.com/images/logo.png",
  "cooprivesud.com": "https://static.wixstatic.com/media/4324c5_6e3deee1024344eb8a6deda4edb7ac83~mv2.jpg/v1/fill/w_360,h_89,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Logo%20couleur%20horizontal.jpg",
  "actionbenevolebsl.org": "https://www.actionbenevolebsl.org/themes/custom/om/img/cab-bsl.svg",
  "associationrenaissance.net": "https://associationrenaissance.net/ressources/images/logo-arptc-oiseau.svg",
  "aqlph.qc.ca": "https://aqlph.qc.ca/app/themes/baserock/assets/img/logo-mobile.svg",
  "sts.qc.ca": "https://www.sts.qc.ca/wp-content/uploads/2025/11/logoSTS_Couleur.svg",
  "rimouskibus.com": "https://www.rimouskibus.com/images/logo_STR.svg",
  "transportvasy.qc.ca": "https://transportvasy.qc.ca/documents/images/logos/l_transportvasy.png",
  "rapho.org": "https://rapho.org/wp-content/uploads/2022/09/logo.png",
  "alzheimerestrie.com": "https://alzheimer.ca/estrie/themes/custom/alz_base/logo--fr.png",
  "sahr.ca": "https://alzheimer.ca/hautrichelieu/themes/custom/alz_base/logo--fr.png",
  "soinsamika.com": "https://www.soinsamika.com/cdn/shop/files/logo-amika-resize-fr.png?v=1746009757&width=400",
  "bienchezsoi.ca": "https://bienchezsoi.ca/medias/logo.png?w=1920",
  "abcharlevoix.com": "https://abcharlevoix.com/wp-content/uploads/2024/03/LogoCAB-Charlevoix-1.png",
  "cabml.ca": "https://cabml.ca/client_file/themes/logos/logo_tag.png?rand=512904",
  "cabboucherville.ca": "https://www.cabboucherville.ca/client_file/themes/logos/logo_tag.svg",
  "cabgc.org": "https://cabgc.org/client_file/themes/logos/logo_tag.png?rand=533943",
  "cabchicchocs.ca": "https://cabchicchocs.ca/client_file/themes/logos/logo_tag.png?rand=387523",
  "cabhsf.org": "https://cabhsf.org/wp-content/uploads/2026/05/cabh-horizontal-rgb.svg",
  "cabvalleyfield.com": "https://cabvalleyfield.com/app/themes/cab/images/logo_cab.jpg",
  "cabmontcalm.com": "https://cabmontcalm.com/client_file/themes/logos/logo_tag.png",
  "kamaide.com": "https://kamaide.com/wp-content/themes/eesad/img/logo_kamaide.png",
  "coupdemainadomicile.com": "https://static.wixstatic.com/media/de6cdb_5cc1796d631d4ae0a6ec49e50e6cd00b~mv2.png/v1/fill/w_138,h_90,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/logo.png",
  "cooplsje.com": "https://cdn.prod.website-files.com/6a3d680e5f8d367f474ee62f/6a3e7c98988d8fb565eaa563_97a8eaeb636b5b45d9d41e729276520c_Logo_aidechezsoi_hor_coul.png",
  "aidechezsoindl.ca": "https://www.aidechezsoindl.ca/wp-content/uploads/2025/01/logo-vertical_aidechezsoi-ndl.png",
  "acsrs.coop": "https://acsrs.coop/wp-content/uploads/2025/07/Logo-ACS_royaume-saguenay_c.png",
  "aideadomicilequebec.com": "https://aideadomicilequebec.com/sites/aideadomicilequebec.com/files/logo-capdiamant.png",
  "tempsdaidechezsoi.com": "https://tempsdaidechezsoi.com/wp-content/uploads/2025/06/logo-Temps-dAide-Chez-Soi.png",
  "agencepourvivrechezsoi.com": "https://agencepourvivrechezsoi.com/wp-content/themes/eesad/img/logo.png",
  "cadmaski.com": "https://cadmaski.com/wp-content/uploads/2023/04/logo-cadmaski.webp",
  "aidesmekinac.ca": "https://aidesmekinac.ca/wp-content/uploads/2023/01/aide-chez-soi-mekinac-logo-300x193.png",
  "interville.ca": "https://www.interville.ca/wp-content/uploads/2019/10/logo-interville.png",
  "aideadomicilecoaticook.com": "https://aideadomicilecoaticook.com/wp-content/themes/eesad/img/logo_eesad-coaticook.png",
  "aidedomicilehsf.com": "https://aidedomicilehsf.com/wp-content/themes/eesad/img/logo-hsf.png",
  "plumeau.qc.ca": "https://plumeau.qc.ca/wp-content/uploads/2025/01/Logo-plumeau-vecteur.webp",
  "coupdebalai.com": "https://static.wixstatic.com/media/599c70_1f17e23f8b9b42d6bc8ab0431ceef0a9~mv2.png/v1/fill/w_118,h_50,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/CDB%20LOGO_edited.png",
  "csadvg.ca": "https://www.csadvg.ca/wp-content/uploads/2014/12/Logo-csadvg1.gif",
  "coopsd.com": "https://www.coopsd.com/wp-content/themes/eesad/img/Logo-Coop-MRC-Montmagny.png",
  "coopservicesadomicile.com": "https://www.coopservicesadomicile.com/wp-content/uploads/2026/03/Logo-Coop-30-ans.png",
  "aidedomicile.ca": "https://www.aidedomicile.ca/medias/img/logo-services-communaute-rousseau.png",
  "aideadomicilevs.ca": "https://aideadomicilevs.ca/wp-content/uploads/2025/08/sadvs_logo.svg",
  "cpmaide.ca": "https://cpmaide.ca/wp-content/themes/coupdepoussemoissons/images/logo_seul.jpg",
  "coopbria.ca": "https://coopbria.ca/wp-content/themes/eesad/img/logo_bria.png",
  "baluchonrepit.com": "https://baluchonrepit.com/images/logo/logo-baluchon.svg",
  "sadl.org": "https://sadl.org/includes/images/logo.png?v=34",
  "pcnca.ca": "https://www.pcnca.ca/wp-content/themes/prqca/dist/svg/logo-pcnca.svg",
  "rphv0312.org": "https://rphv0312.org/wp-content/themes/ekloweb/dist/img/logo.svg?v=1",
  "atccmonteregie.qc.ca": "https://atccmonteregie.qc.ca/client_file/themes/logos/logo_tag.png?rand=281378",
  "albatroslevis.com": "https://albatroslevis.com/wp-content/uploads/2025/04/logo-albatros-35ans-long.png",
  "groupejonathan.ca": "https://groupejonathan.ca/wp-content/uploads/2024/06/GroupeAccompagnementJonathan-logo-v2.png.webp",
  "adirs.ca": "https://adirs.ca/wp-content/uploads/2022/05/cropped-logo-ADIRS-scaled-1-275x178.jpg",
  "auxcouleursdelavie.org": "https://auxcouleursdelavie.org/wp-content/uploads/2024/11/acdlv-logo.jpg#268",
  "rparn.com": "https://static.wixstatic.com/media/631f86_3a29f00e76ac4bbfa9c554c56aa12d79~mv2.png/v1/fill/w_349,h_76,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Logo%20RPARN.png",
  "centreevasion.com": "https://centreevasion.com/wp-content/uploads/2022/11/cropped-logo_small.jpg",
  "ccrva.org": "https://ccrva.org/wp-content/uploads/2020/07/cropped-logo_CCRVA-e1594237509993-8.jpg",
  "eveilcoaticook.ca": "https://eveilcoaticook.ca/wp-content/uploads/2021/03/logo-EveilCoaticook.svg",
  "maisonstraphael.org": "https://maisonstraphael.org/wp-content/uploads/2023/07/MSR_LOGO_2022_COLOR_FR.svg",
  "repitla.ca": "https://repitla.ca/wp-content/uploads/2021/10/RLA_logo.svg",
  "oqpac.com": "https://www.oqpac.com/wp-content/uploads/2019/12/logo_OQPAC.png",
  "mfm.qc.ca": "https://www.mfm.qc.ca/wp-content/uploads/2020/12/MFM-logo2018.png",
  "presencelotbiniere.com": "https://images.squarespace-cdn.com/content/v1/66a7a6b857f08a7c242eceee/33cd0bbe-8986-4891-a797-0d6e5d30ba4d/Logo_Presence_Lotbiniere_Horiz_Couleur.png?format=1500w",
  "palliaide.com": "https://palliaide.com/wp-content/uploads/2021/06/logo.png",
  "entraideplus.org": "https://entraideplus.org/wp-content/uploads/2021/02/LEntraidePlus-logo-service-aines-et-proches-aidant.png.webp",
  "prochesaidantsshawinigan.ca": "https://prochesaidantsshawinigan.ca/wp-content/uploads/2021/04/maison-des-proches-aidant-logo4.png",
  "repitbienetre.com": "https://static.wixstatic.com/media/82cabe_0e73011c0414490898f7116f8c2454fb~mv2.png/v1/fill/w_245,h_140,al_c,lg_1,q_85,enc_avif,quality_auto/Logo.png",
  "captchpl.org": "https://www.captchpl.org/wp-content/uploads/2020/01/logo.png",
  "asepl.org": "https://static.wixstatic.com/media/8b19d1_3b1b8ca9482d48c5acb5c0104490697a~mv2.png/v1/fill/w_290,h_70,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Logo%20clair%20copie.png",
  "albatrosquebec.ca": "https://albatrosquebec.ca/wp-content/uploads/2021/10/albatros-logo-bleu.svg",
  "associationtroublesanxieuxcotenord.com": "https://associationtroublesanxieuxcotenord.com/wp-content/uploads/2025/03/Associat-logo-trans.png",
  "acsmmontreal.qc.ca": "https://acsmmontreal.qc.ca/wp-content/uploads/2023/02/CMHA-logo-french-2-1.svg",
  "centredesoutienentraidants.com": "https://www.centredesoutienentraidants.com/wp-content/uploads/2020/01/logo.svg",
  "reseauaidancemonteregie.org": "https://reseauaidancemonteregie.org/wp-content/uploads/2025/09/RAM_Logo-2-200x70.png",
  "maisonsdeslucioles.ca": "https://maisonsdeslucioles.ca/app/uploads/2022/12/logo.svg",
  "servicesauxaines.org": "https://servicesauxaines.org/wp-content/themes/SAC/assets/images/im_logo-fr.svg",
  "etoiledepacho.ca": "https://etoiledepacho.ca/wp-content/uploads/2025/09/etoile-de-pacho-logo-e1762442493402.png",
  "lmdp.org": "https://lmdp.org/gestion/wp-content/uploads/2020/08/logo-lmdp.png",
  "aidantsvalleebatiscan.org": "https://www.aidantsvalleebatiscan.org//wp-content/uploads/2024/07/logo-aidants-vallee-batiscan.png",
  "prochesaidantsdeschenaux.com": "https://prochesaidantsdeschenaux.com/wp-content/uploads/2023/04/Logo-proche-aidant-des-chenaux-1.png",
  "michel-sarrazin.ca": "https://michel-sarrazin.ca/themes/default/images/common/logo.png",
  "sebreakeyville.ca": "https://sebreakeyville.ca/uploads/3/7/1/8/37188555/editor/service-d-entraide-logo.png?1746217912",
  "lahalte.ca": "https://i0.wp.com/lahalte.ca/wp-content/uploads/2026/11/Logo_final_40e_020426-Mise_en_page_1-removebg-preview.png?resize=438%2C256&ssl=1",
  "apacn.org": "https://j67zg8jyqnxe.cdn.fastcloudwp.com/2016/11/logo-association-des-proches-aidants-de-la-capitale-nationale-2.png",
  "lienpartage.org": "https://lienpartage.org/attachments/Logo/lien-partage_1.jpg",
  "reseaudamis.ca": "https://www.reseaudamis.ca/wp-content/uploads/2026/02/Logo-Header.png",
  "asmfmh.org": "https://asmfmh.org/wp-content/uploads/2023/01/logo-bilingue-2023-asmfmh-400x75.png",
  "ccbm.qc.ca": "https://cabcm.org/wp-content/uploads/2025/02/CABCM_Signature_Simple_Hor_250x66.png.webp",
  "monastere.ca": "https://monastere.ca/wp-content/uploads/2023/09/Logotype_Vectoriel_Monastere-1.svg",
  "aanbr.org": "https://aanbr.org/wp-content/uploads/2023/09/logo_full.svg",
  "prochesaidants.ca": "https://prochesaidants.ca/wp-content/uploads/2024/04/Logo-Menu.svg",
  "cible-emploi.qc.ca": "https://groupehumanova.ca/wp-content/uploads/2025/09/groupehumanova-rvb-logo-sanssymbole-grispale-scaled.png",
  "rsabm.ca": "https://rsabm.ca/wp-content/uploads/2021/01/logo269X98px-300x109.png",
  "rpab.ca": "https://images.squarespace-cdn.com/content/v1/67e44ca09f0b8d3945924ebe/e9cbaa1e-fab6-435f-8e21-2fcd1344d680/regroupement-des-proches-aidants-de-bellechasse-logo.png?format=1500w",
  "maisonalois.org": "https://maisonalois.org/wp-content/uploads/2026/11/Logo-Site-WP-1875-x-688-px.png",
  "espaceprocheaidance.org": "https://espaceprocheaidance.org/wp-content/uploads/2024/04/cropped-cropped-Logo-ESPACE.png",
  "entraideauxaines.ca": "https://entraideauxaines.ca/wp-content/uploads/2017/03/cea-logo.png",
  "novasoinsadomicile.ca": "https://static.wixstatic.com/media/17bc47_6d0d82649d6844b3979b9a4f5645d6e4~mv2.png/v1/crop/x_0,y_60,w_600,h_197/fill/w_302,h_99,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/nova_logo_billingue_rgb_02.png",
  "lumivie.com": "https://lumivie.com/wp-content/uploads/2022/01/logo-lumivie-1.png",
  "aidantshsl.org": "https://www.aidantshsl.org/wp-content/uploads/2025/11/entete-muralelogo.png",
  "appad.ca": "https://appad.ca/wp-content/uploads/logo_header_APPAD.png",
  "repitsdegaby.com": "https://repitsdegaby.com/images/repits-de-gaby-logo-md.jpg",
  "servicesauxaidants.ca": "https://servicesauxaidants.ca/wp-content/uploads/2025/03/Maison-soutien-aux-aidants-logo-top-siteweb-noir.png",
  "aidantsdesseigneuries.org": "https://aidantsdesseigneuries.org/wp-content/uploads/2023/10/Logooct23.jpg",
  "soupapesdelabonnehumeur.com": "https://soupapesdelabonnehumeur.com/fichiersUploadOpt/0-240-0-0-640-335-69f2a00c69f3f730b8d6969769c79579bbef119e12569ac65/20231019130541-logolessoupapes.png",
  "centrecommunautairejonquiere.ca": "https://centrecommunautairejonquiere.ca/templates/images/Logo-Centre.png",
  "cpaq.org": "https://cpaq.org/wp-content/uploads/2024/09/Logo1.png",
  "rdpalesmoulins.ca": "https://rdpalesmoulins.ca/wp-content/uploads/2024/06/proches-aidants-logo.png",
  "tactemis.ca": "https://tactemis.ca/wp-content/themes/ctat/assets/images/brand/2.png",
  "mobilitecharlevoix.ca": "https://mobilitecharlevoix.ca/wp-content/uploads/2025/08/logo-mobilite.svg",
  "transportportneuf.com": "https://transportportneuf.com/images/logo-2.svg",
  "tpmrcb.ca": "https://www.tpmrcb.ca/wp-content/uploads/2024/06/12165354/Logo-Vertical.png?ver=17971548",
  "mobilibus.ca": "https://mobilibus.ca/wp-content/uploads/MRCDD_Logo_Mobilibus_USP_noir_RGB.png",
  "avecbili.ca": "https://avecbili.ca/wp/wp-content/uploads/2023/10/Bili-Logo-Plan-de-travail-23.svg",
  "tcamontmagny.ca": "https://tcamontmagny.ca/wp-content/uploads/2021/08/tca-logo-mobile.png",
  "transportadaptelotbiniere.com": "https://express-lotbiniere.com/wp-content/uploads/2026/07/D-express_header_logo.webp",
  "transportautonomie.com": "https://transportautonomie.com/includes/images/logo.png",
  "amibus.org": "https://amibus.org/wp-content/uploads/logo-amibus.png",
  "transporthsf.com": "https://transporthsf.com/wp-content/uploads/2016/11/logo.png",
  "stcdessources.com": "https://stcdessources.com/wp-content/themes/stc-des-sources/assets/images/logo-menu.svg",
  "tapournous.ca": "https://www.tapournous.ca/wp-content/uploads/2025/09/LOGO_TAPOURNOUS_Mobile-e1759425052600.png",
  "trans-appel.com": "https://trans-appel.com/wp-content/uploads/Trans-Appel-logo01.png",
  "tacim.org": "https://tacim.org/wp-content/uploads/2025/07/thumbnail_TACIM_Logo-original-2010-e1751480179259.jpg",
  "transportlaurentides.ca": "https://www.transportlaurentides.ca/wp-content/uploads/2023/12/logo-tacl-300.png",
  "tacal.ca": "https://cdn.shortpixel.ai/spai/q_lossy+w_223+to_webp+ret_img/tacal.ca/wp-content/uploads/2016/12/logos-Tacal.png",
  "ctachsm.org": "https://ctachsm.org/wp-content/uploads/2025/06/logo-ctachsm-simple.svg",
  "ctamekinac.qc.ca": "https://ctamekinac.qc.ca/wp-content/uploads/2025/07/ctam-logo.svg",
  "omnibusra.com": "https://omnibusra.com/wp-content/uploads/2021/08/Omnibus-Logo.png",
  "stcpierredesaurel.ca": "https://stcpierredesaurel.ca/wp-content/themes/understrap-child/images/logo-mobile.svg",
  "stsv.ca": "https://stsv.ca/brand/logo-stsv.svg",
  "ctacpapineau.com": "https://ctacpapineau.com/assets/wintomato-logo.webp",
  "transporaction.com": "https://transporaction.com/wp-content/uploads/2018/09/TransporAction20Pontiac-2.png"
});
const normalize=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function logoFor(href,title){
 let u;try{u=new URL(href,location.href);}catch(e){return "";}
 const host=u.hostname.toLowerCase().replace(/^www\./,""),name=normalize(title);
 if(host==="alzheimer.ca" && /alzheimer/.test(name)){if(/federation/.test(name)&&/federationquebecoise/.test(u.pathname))return "https://alzheimer.ca/federationquebecoise/themes/custom/alz_base/logo--fr.png";if(/estrie/.test(name)&&/^\/estrie\//.test(u.pathname))return "https://alzheimer.ca/estrie/themes/custom/alz_base/logo--fr.png";if(/haut.richelieu/.test(name)&&/^\/hautrichelieu\//.test(u.pathname))return "https://alzheimer.ca/hautrichelieu/themes/custom/alz_base/logo--fr.png";}
 if(host==="caap.quebec"&&!/\bcaap\b/.test(name))return "";
 if(host==="procheaidance.quebec"&&!/^(proche aidance quebec|repertoire.*proche aidance quebec)/.test(name))return "";
 if(host==="parkinsonquebec.ca"&&!/parkinson quebec/.test(name))return "";
 if(host==="popotes.org"&&!/popote|regroupement/.test(name))return "";
 if(host==="lappui.org"&&!/appui|info.aidant/.test(name))return "";
 return Object.prototype.hasOwnProperty.call(logos,host)?logos[host]:"";
}
const NS="http://www.w3.org/2000/svg";
function fallback(mark,href,title){
 const svg=document.createElementNS(NS,"svg");svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("fill","none");svg.setAttribute("stroke","currentColor");svg.setAttribute("stroke-width","1.7");svg.setAttribute("stroke-linecap","round");svg.setAttribute("stroke-linejoin","round");svg.setAttribute("aria-hidden","true");
 let path="M12 21s-8-4.6-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.4-8 11-8 11Z";
 let host="";try{host=new URL(href,location.href).hostname;}catch(e){}
 if(/(?:gouv\.qc\.ca|quebec\.ca|canada\.ca)$/.test(host))path="M3 10 12 4l9 6H3Zm2 10h14M7 10v7m5-7v7m5-7v7M3 21h18";
 else if(/transport|mobilite|autobus/.test(normalize(title)))path="M5 17V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v10H5Zm0-6h14M7 17v3m10-3v3M8 14h.01M16 14h.01";
 else if(/rampe|equipement|fauteuil/.test(normalize(title)))path="M3 19h18M3 16 17 7h4M7 13v6M17 7v12";
 const p=document.createElementNS(NS,"path");p.setAttribute("d",path);svg.append(p);mark.append(svg);return svg;
}
function markFor(href,title){
 const mark=document.createElement("span");mark.className="aq-org-mark";mark.setAttribute("aria-hidden","true");const generic=fallback(mark,href,title);const src=logoFor(href,title);
 if(src){const img=document.createElement("img");img.alt="";img.width=64;img.height=64;img.loading="lazy";img.decoding="async";img.referrerPolicy="no-referrer";img.className="aq-logo-pending";img.addEventListener("load",()=>{generic.setAttribute("hidden","");img.classList.remove("aq-logo-pending");mark.classList.add("aq-has-logo");},{once:true});img.addEventListener("error",()=>img.remove(),{once:true});mark.append(img);img.src=src;if(img.complete&&img.naturalWidth){generic.setAttribute("hidden","");img.classList.remove("aq-logo-pending");mark.classList.add("aq-has-logo");}}
 return mark;
}
function enhance(card){
 if(card.dataset.aqOrgEnhanced)return;
 const isMap=card.classList.contains("aq-inline-resource");
 const title=isMap?card.querySelector(":scope > a"):card.querySelector("h3");
 const a=isMap?title:card.querySelector("a.action[href],a.lien[href]");
 if(!title||!a||!a.href||!/^https?:/.test(a.href))return;
 card.dataset.aqOrgEnhanced="true";const name=title.textContent.trim();
 const head=document.createElement("div");head.className="aq-org-heading";title.before(head);head.append(markFor(a.href,name),title);
}
const selector=".aq-inline-resource,.carte,.resource";
function scan(root){if(root.nodeType!==1&&root.nodeType!==9)return;if(root.matches&&root.matches(selector))enhance(root);root.querySelectorAll(selector).forEach(enhance);}
scan(document);
new MutationObserver(records=>{for(const record of records){for(const node of record.addedNodes)scan(node);}}).observe(document.body,{childList:true,subtree:true});
})();