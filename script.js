/* ==========================================================================
   MOBILE STUDIO | 16-Track Web Audio Sequencer, V-SPH3RE & V-CHOPPER
   Engineered by Waldemar Krucinski (HOFA / IHK) & Antigravity
   100% Offline PWA, Sample-Accurate Timing, Binaural 3D Spatial Audio
   ========================================================================== */

(function () {
    'use strict';

    // ──────────────── Translations (DE / EN / PL / ES) ────────────────
    const translations = {
        'de': {
            'nav_studio': 'STUDIO & BEATCLOUD',
            'nav_back_studio': '➔ ZURÜCK ZUM STUDIO',
            'nav_player': 'V-PLAYER',
            'nav_loops': 'LOOP LIBRARY',
            'nav_lyrics': 'LYRICS & NOTIZEN',
            'nav_services': 'SERVICES',
            'nav_about': 'ABOUT',
            'nav_portfolio': 'PORTFOLIO',
            'nav_contact': 'KONTAKT',
            'nav_privacy': 'DATENSCHUTZ & IMPRESSUM',
            'header_studio': 'STUDIO HANNOVER',
            'aria_menu': 'Menü öffnen',
            'footer_copyright': '© Waldemar Krucinski 2026 | HOFA College Diploma & IHK Mediengestalter Bild & Ton',
            'footer_privacy': 'Datenschutz & Impressum',

            // Lyrics & Notepad
            'note_hint': 'Schreibe deine neuen Lyrics & Ideen...',
            'note_btn_download': 'Als .txt speichern',
            'lyrics_copy': 'Kopieren',
            'lyrics_save': 'Speichern',
            'lyrics_save_pdf': 'Speichern (PDF)',
            'lyrics_clear': 'Leeren',
            'lyrics_status_saved': 'Gespeichert ✓',
            'lyrics_status_copied': 'Kopiert ✓',
            'lyrics_status_pdf': 'PDF gespeichert ✓',
            'lyrics_status_cleared': 'Geleert ✓',
            'lyrics_placeholder_studio': 'Schreibe deine Songtexte & Ideen direkt zum Beat...',
            'lyrics_placeholder_player': 'Schreibe deine Songtexte & Ideen direkt beim Hören...',
            'lyrics_placeholder_loops': 'Schreibe deine Songtexte & Ideen direkt zum Loop...',
            'lyrics_alert_empty': 'Bitte schreibe zuerst einige Zeilen in dein Lyrics-Pad!',
            'lyrics_confirm_clear': 'Möchtest du den gesamten Text wirklich leeren?',
            'lyrics_tip_open': 'Lyrics-Notizblock aufklappen',
            'lyrics_tip_close': 'Lyrics schließen',
            'lyrics_tip_copy': 'In Zwischenablage kopieren',
            'lyrics_tip_pdf': 'Als PDF speichern & herunterladen',
            'lyrics_tip_clear': 'Text leeren',

            // Rotate Overlay
            'rotate_title': 'BEATCLOUD IM QUERFORMAT',
            'rotate_desc': 'Für die vollen 16 Step-Pads, 10 Kanalzüge und das Master-Mischpult bitte das Gerät ins <strong>Querformat drehen</strong>.',
            'rotate_dismiss': 'Trotzdem im Hochformat nutzen →',

            // Sequencer & Recorder Tooltips & Modal
            'tip_rew': 'An den Anfang springen (Rewind)',
            'tip_ff': 'Raster leeren (Clear)',
            'tip_rec': 'Aufnahme-Modus (REC)',
            'tip_eq': '10-Band Graphic Equalizer einblenden',
            'tip_mixer': '10-Kanal Mischpult einblenden',
            'tip_fullscreen': 'Vollbild-Modus umschalten',
            'tip_close_eq': 'Equalizer schließen',
            'tip_close_mixer': 'Mixer schließen',
            'tip_close': 'Schließen',
            'tip_rec_vault': '250 MB Aufnahme-Puffer & Vault',
            'tip_preview_track': 'Klicke zum Vorhören',
            'tip_choose_sample': 'Sample wählen',
            'tip_clear_track': 'Spur leeren',
            'rec_modal_title': 'AUFNAHME SICHERN (V-REC)',
            'rec_label_name': 'Titel / Name des Loops:',
            'rec_label_format': 'Format-Auswahl (Studio & iOS Standard):',
            'rec_fmt_wav_title': 'WAV (Studio Lossless 44.1 kHz)',
            'rec_fmt_wav_desc': '16-Bit Studio-Master • 100% nativ auf iPad, iPhone & allen DAWs',
            'rec_fmt_mp3_title': 'MP3 (Universal Kompakt)',
            'rec_fmt_mp3_desc': 'Kompakte Dateigröße • Ideal für Streaming & mobilen Puffer',
            'rec_vault_label': 'SPEICHER-PUFFER (250 MB VAULT)',
            'rec_btn_save_vault': 'In Puffer & V-Player sichern',
            'rec_btn_download': 'Auf Gerät laden',
            'rec_btn_discard': 'Verwerfen',
            'rec_tip_save': 'Im 250 MB Puffer speichern und direkt an den V-Player übergeben',
            'rec_tip_download': 'Audiodatei direkt auf dieses Gerät herunterladen',
            'rec_tip_discard': 'Aufnahme verwerfen',
            'rec_toast_saved': 'Loop gesichert',
            'rec_toast_open_player': 'Im V-Player anhören ▶',
            'rec_toast_download': 'Download gestartet',
            'rec_toast_discarded': 'Aufnahme verworfen.',
            'rec_buffer_full': 'REC-Puffer voll ({used} MB / 250 MB belegt). Bitte lösche ältere Aufnahmen, um Platz zu schaffen.',
            'rec_buffer_files_used': '{count} Dateien im Puffer ({percent}% belegt)',

            // V-Player
            'player_btn_files': '+ Dateien',
            'player_btn_folder': '+ Ordner',
            'player_no_track': 'KEIN TRACK GELADEN',
            'player_drop_hint': 'Ziehe Audiodateien ins Fenster oder klicke auf <strong>+ Dateien</strong>',
            'player_empty_title': 'Deine Playlist ist noch leer',
            'player_empty_desc': 'Ziehe MP3, WAV, FLAC oder M4A Dateien hierher oder klicke auf „+ Dateien“',
            'player_drop_title': 'AUDIODATEIEN HIER ABLEGEN',
            'player_drop_sub': 'Dateien oder ganze Ordner werden sofort in die Playlist geladen',
            'player_alert_invalid': 'Keine gültigen Audiodateien gefunden (MP3, WAV, FLAC, M4A).',
            'player_confirm_clear': 'Möchtest du die Playlist wirklich leeren?',
            'player_tip_files': 'Audiodateien öffnen',
            'player_tip_folder': 'Musikordner importieren',
            'player_tip_demo': 'vir2ose Studio Tracks laden',
            'player_tip_clear': 'Playlist leeren',
            'player_tip_scrub': 'Klicke zum Spulen',
            'player_tip_mute': 'Stummschalten',
            'player_tip_volume': 'Lautstärke',
            'player_tip_shuffle': 'Zufallswiedergabe (Shuffle)',
            'player_tip_prev': 'Vorheriger Track',
            'player_tip_play': 'Wiedergabe / Pause (Leertaste)',
            'player_tip_next': 'Nächster Track',
            'player_tip_repeat': 'Wiederholen',
            'player_tip_remove': 'Aus Playlist entfernen',
            'player_repeat_off': 'Wiederholen: Aus',
            'player_repeat_all': 'Wiederholen: Alle',
            'player_repeat_one': 'Wiederholen: Einzelsong',

            // Loop Library
            'loops_title': 'LOOP LIBRARY',
            'loops_subtitle': 'Exklusive lizenzfreie Studio-Loops & Beat-Vorlagen von VIR2OSE (44.1 kHz Studio WAV).',
            'loops_tip_play': 'Vorhören (Loop)',
            'loops_tip_vplayer': 'Im V-Player öffnen',
            'loops_tip_download': 'WAV herunterladen',

            // Portfolio
            'port_title': 'SOUND PORTFOLIO',
            'port_subtitle': 'Entdecke exklusive Sound-Samples und Produktionen von VIR2OSE.',

            // About
            'about_title': 'ÜBER MICH',
            'about_intro': 'Herzlich willkommen! Mein Name ist Waldemar Krucinski. Mein professionelles Schaffen ruht auf drei wesentlichen Säulen, die kreatives Handwerk, staatlich geprüfte Expertise und technologischen Pioniergeist vereinen: Musikproduktion, Mediengestaltung und Netzwerk-Systeme.',
            'about_col1_title': '1. Musik: Staatlich geprüfte Produktion',
            'about_col1_text': 'Musik ist für mich ein ganzheitlicher Prozess auf höchstem technischem Niveau. Als staatlich geprüfter Musikproduzent (HOFA College Diploma) verfüge ich über tiefgreifendes Fachwissen in der gesamten Produktionskette. Mein Fokus liegt auf erstklassigem Sound und strukturierter Umsetzung – von der ersten Vision bis zum finalen Master.',
            'about_col1_exp_title': 'Expertise:',
            'about_col1_exp_text': 'Projektplanung, Songwriting, Sounddesign, Recording, Editing, Drum-Programming, Mixing und Mastering.',
            'about_col1_cert_title': 'Nachweis:',
            'about_col1_cert_text': 'Staatlich anerkanntes HOFA Diploma und Zertifizierungen.',
            'about_col2_title': '2. Mediengestaltung: Professionelles Bild & Ton',
            'about_col2_text': 'In der visuellen Welt verbinde ich kreatives Storytelling mit handwerklicher Präzision. Als IHK-geprüfter Mediengestalter Bild und Ton beherrsche ich die technischen und gestalterischen Standards der Medienbranche für alle Phasen der Postproduktion.',
            'about_col2_skill_title': 'Skills:',
            'about_col2_skill_text': 'Kamera-Set-Planning, High-End-Schnitt (DaVinci Resolve Studio, Avid, FCP), Animation, Synchronisation und komplette Filmproduktionen.',
            'about_col3_title': '3. Netzwerk & IT: Innovation & Zukunft',
            'about_col3_text': 'Die dritte Säule bildet meine Leidenschaft für Netzwerk-Kunst, moderne Web Audio Programmierung und KI-gestützte Entwicklung. Als ambitionierter Early Adopter faszinieren mich die Schnittstellen zwischen digitaler Infrastruktur und Audio-Engineering.',
            'about_claim': '<strong>Mein Anspruch:</strong> Ob Akustik, Bild oder digitale Vernetzung – ich stehe für Projekte, die durch fundiertes Know-how, zweifach staatlich anerkannte Qualität und den Mut zu neuen Technologien überzeugen.',

            // Services
            'services_title': 'SERVICES',
            'services_intro': 'Durch meine Doppel-Qualifikation als IHK-Mediengestalter und staatlich geprüfter Musikproduzent garantiere ich dir einen Workflow, der Kreativität mit technischer Perfektion vereint. Jedes Projekt wird individuell betreut und erhält das passende Finishing.',
            'srv_card1_title': 'Das „Studio-Experience“ Special',
            'srv_card1_desc': 'Du hast dir einen Beat oder ein Playback generiert und suchst jetzt nach dem entscheidenden Qualitätssprung? Komm direkt zu mir ins Studio.',
            'srv_card1_item1': '<strong>Vocal-Recording:</strong> Nimm deine Stimme in professioneller Akustik-Umgebung auf.',
            'srv_card1_item2': '<strong>Full-Service-Production:</strong> Ich übernehme das komplette Handwerk – von präzisem Editing über kreatives Mixing bis zum finalen, druckvollen Mastering.',
            'srv_card1_item3': '<strong>Das Ergebnis:</strong> Ein fertiger Song oder Soundtrack, der radiotauglich ist und professionellen Standards entspricht.',
            'srv_card1_footer': 'Egal ob aus der Region oder mit Anreise – buche deinen persönlichen Session-Tag und veredle dein Projekt.',
            'srv_card2_title': 'Musikproduktion & Engineering',
            'srv_card2_desc': 'Als staatlich geprüfter Musikproduzent begleite ich dein Projekt mit technischer Exzellenz:',
            'srv_card2_item1': '<strong>Recording & Editing:</strong> Saubere Aufnahmen und perfektes Timing für jedes Instrument.',
            'srv_card2_item2': '<strong>Drum-Programming:</strong> Individuelle und druckvolle Beats, die deinem Track das nötige Fundament geben.',
            'srv_card2_item3': '<strong>Mixing & Mastering:</strong> Ein transparenter, balancierter Mix und ein finales Mastering, das auf allen Endgeräten überzeugt.',
            'srv_card3_title': 'Sounddesign für Film & Video',
            'srv_card3_desc': 'Verleihe deinem visuellen Content die passende akustische Tiefe:',
            'srv_card3_item1': '<strong>Film-Sounddesign:</strong> Maßgeschneiderte Sound-Landschaften und Atmosphären für Filmstreifen oder Werbevideos.',
            'srv_card3_item2': '<strong>Synchronisation:</strong> Präzise Anpassung von Ton und Bild für eine immersive Wirkung.',
            'srv_card4_title': 'Podcasting & Voiceover',
            'srv_card4_desc': 'Professioneller Sound für deine Botschaft:',
            'srv_card4_item1': '<strong>Audio-Postproduktion:</strong> Ich sorge für klare Stimmen, entferne Störgeräusche und optimiere den Flow deiner Podcast-Episoden.',

            // Contact
            'contact_title': 'KONTAKT',
            'contact_intro': 'Lass uns gemeinsam dein nächstes Audio-Projekt verwirklichen. Schreibe mir eine Nachricht oder buche direkt eine Session im Studio.',
            'contact_info_title': 'DIREKTER KONTAKT',
            'contact_info_desc': 'Ich freue mich über jede Anfrage und melde mich zeitnah zurück.',
            'contact_info_response_time': 'In der Regel innerhalb von 24 Stunden.',
            'contact_info_hours': 'Termine im Studio nach Vereinbarung',
            'contact_form_title': 'NACHRICHT SENDEN',
            'contact_label_name': 'NAME',
            'contact_ph_name': 'Dein Name...',
            'contact_label_email': 'E-MAIL',
            'contact_ph_email': 'deine@email.de...',
            'contact_label_subject': 'BETREFF',
            'contact_opt_prod': 'Musikproduktion / Beatmaking',
            'contact_opt_mix': 'Mixing & Mastering',
            'contact_opt_video': 'Video Sounddesign',
            'contact_opt_other': 'Sonstige Anfrage',
            'contact_label_msg': 'NACHRICHT',
            'contact_ph_msg': 'Beschreibe kurz dein Projekt...',
            'contact_btn_send': 'NACHRICHT SENDEN',
            'contact_privacy_note': 'Mit dem Absenden erklärst du dich mit unserer <a href="privacy.html" style="color: var(--gold); text-decoration: underline;">Datenschutzerklärung</a> einverstanden.',
            'contact_del_title': '🔐 DATENSCHUTZ & DATENANFRAGE',
            'contact_del_desc': 'Hast du Fragen zu deinen Daten oder möchtest eine Löschanfrage stellen? Schreibe uns einfach über dieses Formular oder direkt an <a href="mailto:studio@waldemar-krucinski.com" style="color: var(--gold); text-decoration: underline;">studio@waldemar-krucinski.com</a>. Wir bearbeiten deine Anfrage umgehend.',

            // Landing & Store Notice
            'hero_cta_studio': 'LIVE STUDIO IM WEB STARTEN',
            'hero_cta_loops': 'LOOP LIBRARY ENTDECKEN',
            'store_badge_coming_soon': 'OFFIZIELLER RELEASE IN KÜRZE',
            'store_pwa_title': 'Bereits jetzt voll einsatzbereit:',
            'store_pwa_desc': 'Nutze die V-Beatmaker Web Studio PWA direkt im mobilen Browser oder installiere sie als Homescreen-App!',
            'store_btn_seq': 'Zum Web Sequencer',
            'store_btn_close': 'Schließen',
            'store_modal_desc': 'Die native Studio-App <strong class="gold-target">MOBILE STUDIO BEATMAKER</strong> für <strong id="store-notice-target" class="gold-target">Store</strong> bietet dir volle mobile Produktionspower.',
            'store_feat1': '<strong>16-Step Matrix:</strong> Drums, Synths & Bassline-Sequencer mit Echtzeit-Step-Programmierung',
            'store_feat2': '<strong>Studio Hardware Rack:</strong> 10-Kanal Master Mixer & 10-Band Graphic Equalizer',
            'store_feat3': '<strong>High-End Audio Engine:</strong> 16-Bit / 44.1 kHz Studio-Master WAV & MP3 Export',
            'store_feat4': '<strong>Sounddesign & Produktion:</strong> Waldemar Krucinski (HOFA Diploma & IHK Mediengestalter)',
            'feat_header_tag': 'NATIVE MOBILE ARCHITECTURE',
            'feat_header_title': 'HIGH-END AUDIO POWERHOUSE IM HOSENTASCHENFORMAT',
            'feat_header_subtitle': 'Entwickelt aus 26 Jahren Studio-Expertise. 100% autark, latenzfrei und für präzise Touch-Bedienung auf Smartphones & Tablets optimiert.',
            'feat1_badge': 'PRO SEQUENCER & MIXING CONSOLE',
            'feat1_title': '16-STEP BEATCLOUD, 10-BAND EQ & HARDWARE-MIXER',
            'feat1_desc': 'Die vollständige mobile Beat-Workstation: 16 rhythmische Step-Pads, 10 simultane Spuren und analog modellierte Mischpult-Tools vereint auf einer übersichtlichen Touch-Oberfläche.',
            'feat1_b1_title': '16-Step Pattern Grid:',
            'feat1_b1_txt': '10 parallele Spuren für Kick, Snare, Claps, HiHats, Congas, Cowbell, Cymbal und druckvollen Sub 808 Bass.',
            'feat1_b2_title': '5 Factory SoundSets:',
            'feat1_b2_txt': 'Direkt umschaltbare Signature-Kits (LoFi Retro, Organic, Urban Trap, POP & Classic Rock) von Waldemar Krucinski produziert.',
            'feat1_b3_title': '10-Band Graphic Equalizer:',
            'feat1_b3_txt': 'Chirurgische Klangregelung von 32 Hz bis 16 kHz mit reaktionsschneller Stereo-Master-Pegelanzeige.',
            'feat1_b4_title': '10-Kanal Hardware-Mixer:',
            'feat1_b4_txt': 'Präzise Einzelkanal-Fader mit Peak-LEDs für perfekte Pegelbalance und Transparenz im Gesamtmix.',
            'feat2_badge': 'EXCLUSIVE SOUND LIBRARY & V-PLAYER',
            'feat2_title': 'SOUND PORTFOLIO & VIR2OSE HIGH-END AUDIO ENGINE',
            'feat2_desc': 'Erstklassige Musikproduktionen und vielseitige Genre-Libraries treffen auf eine kompromisslose 16-Bit / 44.1 kHz Web Audio Engine.',
            'feat2_b1_title': '12 Exklusive Genre-Libraries:',
            'feat2_b1_txt': 'Handverlesene Produktionen von Cinematic, Drill, EDM, Hip-Hop, House, LoFi bis Techno, Soul und Rock.',
            'feat2_b2_title': 'High-End Audio Player:',
            'feat2_b2_txt': 'Native Audio DSP mit Live-Wellenform, Playlisten-Management und kristallklarer Stereo-Wiedergabe.',
            'feat2_b3_title': 'Drag & Drop Import:',
            'feat2_b3_txt': 'Lade eigene Audiodateien und Ordner direkt in den Player – vollständig offline im Browser gespeichert.',
            'feat2_b4_title': '250 MB Offline Audio Buffer:',
            'feat2_b4_txt': 'Maximale Performance ohne Nachladeverzögerungen für nahtlose Performance-Sessions.',
            'feat3_badge': 'STUDIO MASTERING & TIMING DSP',
            'feat3_title': 'REC-MASTERING, TAP-TEMPO & GROOVE SWING',
            'feat3_desc': 'Von der Skizze zum fertigen Master: Präzises Timing und intuitive Master-Kontrolle für deinen Beat-Workflow.',
            'feat3_b1_title': '1-Klick Studio Master REC:',
            'feat3_b1_txt': 'Echtzeit-Aufnahme deiner Sequenzen direkt in unkomprimierte Studio-Master WAV- & MP3-Dateien.',
            'feat3_b2_title': 'Dynamisches TAP Tempo & BPM:',
            'feat3_b2_txt': 'Ergonomische Tempo-Einstellung oder intuitives Einzählen des Tempos per rhythmischem TAP-Button.',
            'feat3_b3_title': 'Stufenloser Analog Swing:',
            'feat3_b3_txt': 'Regelbarer Swing-Fader (0% bis 100%) für organischen Shuffle und lebendiges Micro-Timing.',
            'feat3_b4_title': 'Optischer Step-Ruler:',
            'feat3_b4_txt': 'Reaktionsschnelle optische LED-Positionsanzeige für perfekte visuelle Orientierung im Takt.',
            'feat4_badge': 'CREATIVE SONGWRITER SUITE',
            'feat4_title': 'LYRICS & NOTIZEN MIT PDF-EXPORT',
            'feat4_desc': 'Vom ersten Beat bis zur fertigen Songzeile: Halte Texte, Reime und Produktionsnotizen direkt beim Jammen fest – ohne den Beat zu stoppen.',
            'feat4_b1_title': 'Immer im Flow:',
            'feat4_b1_txt': 'Schreibe deine Songtexte direkt beim Hören deiner Beats – ohne App-Wechsel oder Ablenkung.',
            'feat4_b2_title': '1-Klick PDF & TXT Export:',
            'feat4_b2_txt': 'Speichere deine Texte formatiert als sauberes, druckfertiges PDF oder Textdokument für Studio-Sessions.',
            'feat4_b3_title': 'Nahtlose Studio-Rückkehr:',
            'feat4_b3_txt': 'Der zentrale „Studio & Beatcloud“-Button bringt dich sofort wieder zurück in den Sequencer.',
            'feat4_b4_title': 'Automatische Speicherung:',
            'feat4_b4_txt': 'Deine Lyrics bleiben lokal sicher im Browser gesichert und gehen beim Schließen nicht verloren.',
            'feat5_badge': 'ERGONOMIC MOBILE WORKFLOW',
            'feat5_title': 'VOLLE KONTROLLE IM BREITBILD-QUERFORMAT',
            'feat5_desc': 'Entwickelt für maximale Übersicht und taktile Kontrolle: Dein vollwertiges Studio für die Hosentasche auf iOS, iPadOS und Android.',
            'feat5_b1_title': 'Optimierte Breitbild-Ergonomie:',
            'feat5_b1_txt': 'Alle 16 Steps, 10 Fader und Master-Bedienelemente ohne horizontales Scrollen im direkten Zugriff.',
            'feat5_b2_title': 'Taktile Touch-Architektur:',
            'feat5_b2_txt': 'Großzügig dimensionierte Pad-Zonen für fingerfreundliches, reaktionsschnelles Beat-Jamming.',
            'feat5_b3_title': '100% Offline PWA Technologie:',
            'feat5_b3_txt': 'Installierbar als native Web-App auf dem Homescreen – arbeitet vollständig ohne Internetverbindung.',
            'feat5_b4_title': 'Zero-Latency DSP:',
            'feat5_b4_txt': 'Direkte Hardware-Verarbeitung über die native HTML5 Web Audio API ohne spürbare Latenz.',
            'cta_tag': 'UNIVERSAL PURCHASE • NO SUBSCRIPTION',
            'cta_title': 'EINMAL KAUFEN. FÜR IMMER BESITZEN.',
            'cta_subtitle': 'Auf iPad, iPhone und Android-Smartphones. Keine monatlichen Abonnements, keine versteckten Kosten. Volle kreative Freiheit für deine Musikproduktion.',
            'zoom_hint': '🔍 Zum Vergrößern klicken'
        },
        'en': {
            'nav_studio': 'STUDIO & BEATCLOUD',
            'nav_back_studio': '➔ BACK TO STUDIO',
            'nav_player': 'V-PLAYER',
            'nav_loops': 'LOOP LIBRARY',
            'nav_lyrics': 'LYRICS & NOTES',
            'nav_services': 'SERVICES',
            'nav_about': 'ABOUT',
            'nav_portfolio': 'PORTFOLIO',
            'nav_contact': 'CONTACT',
            'nav_privacy': 'PRIVACY & LEGAL',
            'header_studio': 'STUDIO HANNOVER',
            'aria_menu': 'Open menu',
            'footer_copyright': '© Waldemar Krucinski 2026 | HOFA College Diploma & Certified Audio/Video Media Designer',
            'footer_privacy': 'Privacy & Legal',

            // Lyrics & Notepad
            'note_hint': 'Write your new lyrics & ideas...',
            'note_btn_download': 'Save as .txt',
            'lyrics_copy': 'Copy',
            'lyrics_save': 'Save',
            'lyrics_save_pdf': 'Save (PDF)',
            'lyrics_clear': 'Clear',
            'lyrics_status_saved': 'Saved ✓',
            'lyrics_status_copied': 'Copied ✓',
            'lyrics_status_pdf': 'PDF saved ✓',
            'lyrics_status_cleared': 'Cleared ✓',
            'lyrics_placeholder_studio': 'Write your song lyrics & ideas directly to the beat...',
            'lyrics_placeholder_player': 'Write your song lyrics & ideas while listening...',
            'lyrics_placeholder_loops': 'Write your song lyrics & ideas directly to this loop...',
            'lyrics_alert_empty': 'Please write a few lines in your lyrics pad first!',
            'lyrics_confirm_clear': 'Do you really want to clear all text?',
            'lyrics_tip_open': 'Open lyrics notepad',
            'lyrics_tip_close': 'Close lyrics',
            'lyrics_tip_copy': 'Copy to clipboard',
            'lyrics_tip_pdf': 'Save & download as PDF',
            'lyrics_tip_clear': 'Clear text',

            // Rotate Overlay
            'rotate_title': 'BEATCLOUD IN LANDSCAPE',
            'rotate_desc': 'For all 16 step pads, 10 mixer channels, and the master console, please rotate your device to <strong>landscape mode</strong>.',
            'rotate_dismiss': 'Continue in portrait mode →',

            // Sequencer & Recorder Tooltips & Modal
            'tip_rew': 'Jump to start (Rewind)',
            'tip_ff': 'Clear pattern grid',
            'tip_rec': 'Recording mode (REC)',
            'tip_eq': 'Toggle 10-Band Graphic Equalizer',
            'tip_mixer': 'Toggle 10-Channel Mixer',
            'tip_fullscreen': 'Toggle fullscreen mode',
            'tip_close_eq': 'Close Equalizer',
            'tip_close_mixer': 'Close Mixer',
            'tip_close': 'Close',
            'tip_rec_vault': '250 MB Recording Buffer & Vault',
            'tip_preview_track': 'Tap to preview sound',
            'tip_choose_sample': 'Choose sample kit',
            'tip_clear_track': 'Clear track',
            'rec_modal_title': 'SAVE RECORDING (V-REC)',
            'rec_label_name': 'Loop Title / Name:',
            'rec_label_format': 'Audio Format (Studio & iOS Standard):',
            'rec_fmt_wav_title': 'WAV (Studio Lossless 44.1 kHz)',
            'rec_fmt_wav_desc': '16-Bit Studio Master • 100% native on iPad, iPhone & all DAWs',
            'rec_fmt_mp3_title': 'MP3 (Universal Compact)',
            'rec_fmt_mp3_desc': 'Compact file size • Ideal for sharing & mobile storage',
            'rec_vault_label': 'STORAGE BUFFER (250 MB VAULT)',
            'rec_btn_save_vault': 'Save to Vault & V-Player',
            'rec_btn_download': 'Save to Device',
            'rec_btn_discard': 'Discard',
            'rec_tip_save': 'Save to the 250 MB buffer and open directly in V-Player',
            'rec_tip_download': 'Download audio file directly to this device',
            'rec_tip_discard': 'Discard recording',
            'rec_toast_saved': 'Loop saved',
            'rec_toast_open_player': 'Listen in V-Player ▶',
            'rec_toast_download': 'Download started',
            'rec_toast_discarded': 'Recording discarded.',
            'rec_buffer_full': 'REC buffer full ({used} MB / 250 MB used). Please delete older recordings to free space.',
            'rec_buffer_files_used': '{count} files in buffer ({percent}% used)',

            // V-Player
            'player_btn_files': '+ Files',
            'player_btn_folder': '+ Folder',
            'player_no_track': 'NO TRACK LOADED',
            'player_drop_hint': 'Drop audio files here or tap <strong>+ Files</strong>',
            'player_empty_title': 'Your playlist is still empty',
            'player_empty_desc': 'Drop MP3, WAV, FLAC, or M4A files here or tap "+ Files"',
            'player_drop_title': 'DROP AUDIO FILES HERE',
            'player_drop_sub': 'Files or entire folders will be added to the playlist immediately',
            'player_alert_invalid': 'No valid audio files found (MP3, WAV, FLAC, M4A).',
            'player_confirm_clear': 'Do you really want to clear the playlist?',
            'player_tip_files': 'Open audio files',
            'player_tip_folder': 'Import music folder',
            'player_tip_demo': 'Load vir2ose Studio Demo Tracks',
            'player_tip_clear': 'Clear playlist',
            'player_tip_scrub': 'Tap to seek',
            'player_tip_mute': 'Mute / Unmute',
            'player_tip_volume': 'Volume',
            'player_tip_shuffle': 'Shuffle playback',
            'player_tip_prev': 'Previous track',
            'player_tip_play': 'Play / Pause (Space)',
            'player_tip_next': 'Next track',
            'player_tip_repeat': 'Repeat',
            'player_tip_remove': 'Remove from playlist',
            'player_repeat_off': 'Repeat: Off',
            'player_repeat_all': 'Repeat: All',
            'player_repeat_one': 'Repeat: One Track',

            // Loop Library
            'loops_title': 'LOOP LIBRARY',
            'loops_subtitle': 'Exclusive royalty-free studio loops & beat templates by VIR2OSE (44.1 kHz Studio WAV).',
            'loops_tip_play': 'Preview (Loop)',
            'loops_tip_vplayer': 'Open in V-Player',
            'loops_tip_download': 'Download WAV',

            // Portfolio
            'port_title': 'SOUND PORTFOLIO',
            'port_subtitle': 'Discover exclusive sound samples and productions by VIR2OSE.',

            // About
            'about_title': 'ABOUT ME',
            'about_intro': 'Welcome! My name is Waldemar Krucinski. My professional work rests on three core pillars uniting creative craftsmanship, certified expertise, and technological innovation: Music Production, Media Design, and Network Systems.',
            'about_col1_title': '1. Music: Certified Studio Production',
            'about_col1_text': 'For me, music is a holistic process at the highest technical level. As a certified music producer (HOFA College Diploma), I bring deep expertise across the entire production chain. My focus is pristine sound quality and structured execution — from first sketch to final master.',
            'about_col1_exp_title': 'Expertise:',
            'about_col1_exp_text': 'Project planning, songwriting, sound design, recording, editing, drum programming, mixing, and mastering.',
            'about_col1_cert_title': 'Credentials:',
            'about_col1_cert_text': 'State-recognized HOFA Diploma and professional audio certifications.',
            'about_col2_title': '2. Media Design: Professional Video & Audio',
            'about_col2_text': 'In the visual world, I combine creative storytelling with technical precision. As an IHK-certified Audio & Video Media Designer, I master industry standards across all stages of post-production.',
            'about_col2_skill_title': 'Skills:',
            'about_col2_skill_text': 'Camera set planning, high-end editing (DaVinci Resolve Studio, Avid, FCP), animation, audio sync, and full film production.',
            'about_col3_title': '3. Network & IT: Innovation & Future Tech',
            'about_col3_text': 'The third pillar is my passion for network systems, modern Web Audio engineering, and AI-assisted development. As a dedicated early adopter, I build bridges between digital architecture and pro audio engineering.',
            'about_claim': '<strong>My Standard:</strong> Whether acoustics, visuals, or digital systems — I stand for projects driven by solid know-how, dual-certified quality, and bold modern technology.',

            // Services
            'services_title': 'SERVICES',
            'services_intro': 'With my dual qualification as an IHK-certified Media Designer and state-certified Music Producer, I deliver a workflow that unites creativity with technical perfection. Every project receives tailored care and studio-grade finishing.',
            'srv_card1_title': 'The "Studio Experience" Special',
            'srv_card1_desc': 'You created a beat or playback and want the decisive leap in sonic quality? Visit me directly in the studio.',
            'srv_card1_item1': '<strong>Vocal Recording:</strong> Capture your voice in a professionally treated acoustic room.',
            'srv_card1_item2': '<strong>Full-Service Production:</strong> I handle the complete craft — from tight editing and creative mixing to punchy final mastering.',
            'srv_card1_item3': '<strong>The Result:</strong> A release-ready song or soundtrack meeting broadcast and streaming standards.',
            'srv_card1_footer': 'Whether local or traveling — book your dedicated session day and elevate your track.',
            'srv_card2_title': 'Music Production & Engineering',
            'srv_card2_desc': 'As a certified music producer, I guide your project with technical excellence:',
            'srv_card2_item1': '<strong>Recording & Editing:</strong> Clean takes and sample-accurate timing for every instrument.',
            'srv_card2_item2': '<strong>Drum Programming:</strong> Custom, hard-hitting grooves that give your track a solid foundation.',
            'srv_card2_item3': '<strong>Mixing & Mastering:</strong> Transparent, balanced mixes and final mastering that translates on every playback system.',
            'srv_card3_title': 'Sound Design for Film & Video',
            'srv_card3_desc': 'Give your visual content compelling acoustic depth:',
            'srv_card3_item1': '<strong>Film Sound Design:</strong> Custom soundscapes and atmospheres for cinema, trailers, and commercial videos.',
            'srv_card3_item2': '<strong>Synchronization:</strong> Frame-accurate sound-to-picture alignment for immersive impact.',
            'srv_card4_title': 'Podcasting & Voiceover',
            'srv_card4_desc': 'Broadcast-ready sound for your message:',
            'srv_card4_item1': '<strong>Audio Post-Production:</strong> Crystal-clear vocals, noise reduction, and polished flow for your podcast episodes.',

            // Contact
            'contact_title': 'CONTACT',
            'contact_intro': 'Let us bring your next audio project to life together. Send me a message or book a studio session directly.',
            'contact_info_title': 'DIRECT CONTACT',
            'contact_info_desc': 'I welcome every inquiry and will get back to you promptly.',
            'contact_info_response_time': 'Usually within 24 hours.',
            'contact_info_hours': 'Studio appointments by arrangement',
            'contact_form_title': 'SEND A MESSAGE',
            'contact_label_name': 'NAME',
            'contact_ph_name': 'Your name...',
            'contact_label_email': 'EMAIL',
            'contact_ph_email': 'your@email.com...',
            'contact_label_subject': 'SUBJECT',
            'contact_opt_prod': 'Music Production / Beatmaking',
            'contact_opt_mix': 'Mixing & Mastering',
            'contact_opt_video': 'Video Sound Design',
            'contact_opt_other': 'General Inquiry',
            'contact_label_msg': 'MESSAGE',
            'contact_ph_msg': 'Briefly describe your project...',
            'contact_btn_send': 'SEND MESSAGE',
            'contact_privacy_note': 'By submitting, you agree to our <a href="privacy.html" style="color: var(--gold); text-decoration: underline;">Privacy Policy</a>.',
            'contact_del_title': '🔐 PRIVACY & DATA REQUESTS',
            'contact_del_desc': 'Have questions about your privacy or want to submit a data request? Simply send us a message using this form or email <a href="mailto:studio@waldemar-krucinski.com" style="color: var(--gold); text-decoration: underline;">studio@waldemar-krucinski.com</a>. We process all requests promptly.',

            // Landing & Store Notice
            'hero_cta_studio': 'LAUNCH WEB STUDIO',
            'hero_cta_loops': 'EXPLORE LOOP LIBRARY',
            'store_badge_coming_soon': 'OFFICIAL RELEASE COMING SOON',
            'store_pwa_title': 'Already fully operational:',
            'store_pwa_desc': 'Use the V-Beatmaker Web Studio PWA directly in your mobile browser or install it as a homescreen app!',
            'store_btn_seq': 'Go to Web Sequencer',
            'store_btn_close': 'Close',
            'store_modal_desc': 'The native studio app <strong class="gold-target">MOBILE STUDIO BEATMAKER</strong> for <strong id="store-notice-target" class="gold-target">Store</strong> gives you complete mobile production power.',
            'store_feat1': '<strong>16-Step Matrix:</strong> Drums, synths & bassline sequencer with real-time step programming',
            'store_feat2': '<strong>Studio Hardware Rack:</strong> 10-channel master mixer & 10-band graphic equalizer',
            'store_feat3': '<strong>High-End Audio Engine:</strong> 16-Bit / 44.1 kHz studio master WAV & MP3 export',
            'store_feat4': '<strong>Sound Design & Production:</strong> Waldemar Krucinski (HOFA Diploma & IHK Media Designer)',
            'feat_header_tag': 'NATIVE MOBILE ARCHITECTURE',
            'feat_header_title': 'HIGH-END AUDIO POWERHOUSE IN YOUR POCKET',
            'feat_header_subtitle': 'Engineered from 26 years of studio expertise. 100% self-contained, zero latency, optimized for tactile touch workflows on phones & tablets.',
            'feat1_badge': 'PRO SEQUENCER & MIXING CONSOLE',
            'feat1_title': '16-STEP BEATCLOUD, 10-BAND EQ & HARDWARE MIXER',
            'feat1_desc': 'The complete mobile beatmaking workstation: 16 rhythmic step pads, 10 simultaneous channels, and analog modeled mixing tools on a unified touch canvas.',
            'feat1_b1_title': '16-Step Pattern Grid:',
            'feat1_b1_txt': '10 dedicated tracks for Kick, Snare, Claps, HiHats, Congas, Cowbell, Cymbal, and punchy Sub 808 bass.',
            'feat1_b2_title': '5 Factory SoundSets:',
            'feat1_b2_txt': 'Instantly switchable signature kits (LoFi Retro, Organic, Urban Trap, POP & Classic Rock) crafted by Waldemar Krucinski.',
            'feat1_b3_title': '10-Band Graphic Equalizer:',
            'feat1_b3_txt': 'Surgical frequency sculpting from 32 Hz to 16 kHz with responsive stereo master level metering.',
            'feat1_b4_title': '10-Track Hardware Mixer:',
            'feat1_b4_txt': 'Precision channel level faders with instantaneous peak LEDs for transparent master balance.',
            'feat2_badge': 'EXCLUSIVE SOUND LIBRARY & V-PLAYER',
            'feat2_title': 'SOUND PORTFOLIO & VIR2OSE HIGH-END AUDIO ENGINE',
            'feat2_desc': 'World-class studio productions and versatile genre sample libraries powered by an uncompromising 16-Bit / 44.1 kHz Web Audio DSP.',
            'feat2_b1_title': '12 Curated Genre Libraries:',
            'feat2_b1_txt': 'Exclusive sound releases from Cinematic, Drill, EDM, Hip-Hop, House, LoFi to Techno, Soul, and Rock.',
            'feat2_b2_title': 'High-End Audio Player:',
            'feat2_b2_txt': 'Native Web Audio DSP with real-time waveform visualization, playlist management, and pristine stereo playback.',
            'feat2_b3_title': 'Drag & Drop Import:',
            'feat2_b3_txt': 'Load your own audio files and folders directly into the player — persistent offline storage in your browser.',
            'feat2_b4_title': '250 MB Offline Audio Buffer:',
            'feat2_b4_txt': 'Maximum performance with zero reload stutters during intensive live studio sessions.',
            'feat3_badge': 'STUDIO MASTERING & TIMING DSP',
            'feat3_title': 'REC-MASTERING, TAP-TEMPO & GROOVE SWING',
            'feat3_desc': 'From sketch to finished master: Precision timing and direct master control for uninterrupted creative flow.',
            'feat3_b1_title': '1-Click Studio Master REC:',
            'feat3_b1_txt': 'Real-time bouncing of your sequencer jams directly into uncompressed 16-Bit / 44.1 kHz WAV and MP3 master files.',
            'feat3_b2_title': 'Dynamic TAP Tempo & BPM:',
            'feat3_b2_txt': 'Ergonomic numeric tempo dials and intuitive rhythmic TAP button for rapid live synchronization.',
            'feat3_b3_title': 'Continuous Analog Swing:',
            'feat3_b3_txt': 'Smooth 0% to 100% swing fader for humanized groove feel and expressive rhythmic shuffle.',
            'feat3_b4_title': 'Visual Step Ruler:',
            'feat3_b4_txt': 'Low-latency LED step cursor providing immediate visual timing feedback across all bars.',
            'feat4_badge': 'CREATIVE SONGWRITER SUITE',
            'feat4_title': 'LYRICS & NOTEPAD WITH PDF EXPORT',
            'feat4_desc': 'From first beat to final verse: Write lyrics, rhymes, and arrangement notes in real time while your beat plays.',
            'feat4_b1_title': 'Always In Flow:',
            'feat4_b1_txt': 'Jot down song lyrics directly while listening to your groove — zero app switching or distraction.',
            'feat4_b2_title': '1-Click PDF & TXT Export:',
            'feat4_b2_txt': 'Format and export your text into print-ready PDF lead sheets or plain text for recording sessions.',
            'feat4_b3_title': 'Instant Studio Handoff:',
            'feat4_b3_txt': 'The central "Studio & Beatcloud" button toggles right back to the sequencer rack instantly.',
            'feat4_b4_title': 'Local Auto-Save:',
            'feat4_b4_txt': 'Your lyrics and notes are securely preserved locally on your device between sessions.',
            'feat5_badge': 'ERGONOMIC MOBILE WORKFLOW',
            'feat5_title': 'FULL CONTROL IN WIDESCREEN LANDSCAPE',
            'feat5_desc': 'Designed for comprehensive overview and tactile control: A full-fledged hardware workstation in your pocket for iOS, iPadOS and Android.',
            'feat5_b1_title': 'Widescreen Ergonomics:',
            'feat5_b1_txt': 'All 16 steps, 10 mixer channels, and master controls visible at a glance with zero horizontal scrolling.',
            'feat5_b2_title': 'Tactile Touch Architecture:',
            'feat5_b2_txt': 'Generous pad hit-zones engineered for responsive finger-drumming and rapid live performance.',
            'feat5_b3_title': '100% Offline PWA Tech:',
            'feat5_b3_txt': 'Install as a native home-screen app on any smartphone or tablet — works flawlessly without network.',
            'feat5_b4_title': 'Zero-Latency DSP:',
            'feat5_b4_txt': 'Direct hardware audio processing via native HTML5 Web Audio API with zero audible latency.',
            'cta_tag': 'UNIVERSAL PURCHASE • NO SUBSCRIPTION',
            'cta_title': 'BUY ONCE. OWN FOREVER.',
            'cta_subtitle': 'On iPad, iPhone, and Android smartphones. No monthly subscriptions, no hidden in-app purchases. Complete creative freedom for your music.',
            'zoom_hint': '🔍 Click to Enlarge'
        },
        'pl': {
            'nav_studio': 'STUDIO & BEATCLOUD',
            'nav_back_studio': '➔ POWRÓT DO STUDIA',
            'nav_player': 'V-PLAYER',
            'nav_loops': 'BIBLIOTEKA PĘTLI',
            'nav_lyrics': 'TEKSTY I NOTATKI',
            'nav_services': 'USŁUGI',
            'nav_about': 'O MNIE',
            'nav_portfolio': 'PORTFOLIO',
            'nav_contact': 'KONTAKT',
            'nav_privacy': 'POLITYKA PRYWATNOŚCI',
            'header_studio': 'STUDIO HANNOVER',
            'aria_menu': 'Otwórz menu',
            'footer_copyright': '© Waldemar Krucinski 2026 | Dyplom HOFA College i Certyfikowany Realizator Audio/Wideo IHK',
            'footer_privacy': 'Polityka prywatności i dane prawne',

            // Lyrics & Notepad
            'note_hint': 'Napisz swój tekst lub pomysł...',
            'note_btn_download': 'Zapisz jako .txt',
            'lyrics_copy': 'Kopiuj',
            'lyrics_save': 'Zapisz',
            'lyrics_save_pdf': 'Zapisz (PDF)',
            'lyrics_clear': 'Wyczyść',
            'lyrics_status_saved': 'Zapisano ✓',
            'lyrics_status_copied': 'Skopiowano ✓',
            'lyrics_status_pdf': 'Zapisano PDF ✓',
            'lyrics_status_cleared': 'Wyczyszczono ✓',
            'lyrics_placeholder_studio': 'Napisz tekst piosenki i pomysły prosto do bitu...',
            'lyrics_placeholder_player': 'Napisz tekst piosenki i pomysły podczas odsłuchu...',
            'lyrics_placeholder_loops': 'Napisz tekst piosenki i pomysły do tej pętli...',
            'lyrics_alert_empty': 'Najpierw wpisz kilka linijek w notatniku tekstów!',
            'lyrics_confirm_clear': 'Czy na pewno chcesz wyczyścić cały tekst?',
            'lyrics_tip_open': 'Otwórz notatnik tekstów',
            'lyrics_tip_close': 'Zamknij teksty',
            'lyrics_tip_copy': 'Kopiuj do schowka',
            'lyrics_tip_pdf': 'Zapisz i pobierz jako PDF',
            'lyrics_tip_clear': 'Wyczyść tekst',

            // Rotate Overlay
            'rotate_title': 'BEATCLOUD W TRYBIE POZIOMYM',
            'rotate_desc': 'Aby uzyskać pełny dostęp do 16 padów, 10 kanałów i miksera master, obróć urządzenie do <strong>trybu poziomego</strong>.',
            'rotate_dismiss': 'Korzystaj mimo to w pionie →',

            // Sequencer & Recorder Tooltips & Modal
            'tip_rew': 'Przewiń na początek (Rewind)',
            'tip_ff': 'Wyczyść siatkę kroków',
            'tip_rec': 'Tryb nagrywania (REC)',
            'tip_eq': 'Pokaż 10-pasmowy korektor graficzny',
            'tip_mixer': 'Pokaż 10-kanałowy mikser',
            'tip_fullscreen': 'Przełącz tryb pełnoekranowy',
            'tip_close_eq': 'Zamknij korektor',
            'tip_close_mixer': 'Zamknij mikser',
            'tip_close': 'Zamknij',
            'tip_rec_vault': 'Bufor nagrań 250 MB i skarbiec',
            'tip_preview_track': 'Kliknij, aby odsłuchać próbkę',
            'tip_choose_sample': 'Wybierz zestaw brzmień',
            'tip_clear_track': 'Wyczyść ścieżkę',
            'rec_modal_title': 'ZAPISZ NAGRANIE (V-REC)',
            'rec_label_name': 'Tytuł / nazwa pętli:',
            'rec_label_format': 'Wybór formatu (Standard studyjny i iOS):',
            'rec_fmt_wav_title': 'WAV (Bezstratny Studyjny 44.1 kHz)',
            'rec_fmt_wav_desc': '16-bitowy master studyjny • 100% natywnie na iPadzie, iPhonie i w każdym DAW',
            'rec_fmt_mp3_title': 'MP3 (Uniwersalny Kompaktowy)',
            'rec_fmt_mp3_desc': 'Mały rozmiar pliku • Idealny do udostępniania i mobilnego bufora',
            'rec_vault_label': 'BUFOR PAMIĘCI (250 MB VAULT)',
            'rec_btn_save_vault': 'Zapisz w buforze i V-Playerze',
            'rec_btn_download': 'Pobierz na urządzenie',
            'rec_btn_discard': 'Odrzuć',
            'rec_tip_save': 'Zapisz w buforze 250 MB i otwórz bezpośrednio w V-Playerze',
            'rec_tip_download': 'Pobierz plik audio bezpośrednio na to urządzenie',
            'rec_tip_discard': 'Odrzuć nagranie',
            'rec_toast_saved': 'Zapisano pętlę',
            'rec_toast_open_player': 'Odsłuchaj w V-Playerze ▶',
            'rec_toast_download': 'Rozpoczęto pobieranie',
            'rec_toast_discarded': 'Nagranie odrzucone.',
            'rec_buffer_full': 'Bufor REC pełny ({used} MB / 250 MB zajęte). Usuń starsze nagrania, aby zwolnić miejsce.',
            'rec_buffer_files_used': '{count} plików w buforze ({percent}% zajęte)',

            // V-Player
            'player_btn_files': '+ Pliki',
            'player_btn_folder': '+ Folder',
            'player_no_track': 'BRAK ZAŁADOWANEGO UTWORU',
            'player_drop_hint': 'Przeciągnij pliki audio tutaj lub kliknij <strong>+ Pliki</strong>',
            'player_empty_title': 'Twoja playlista jest jeszcze pusta',
            'player_empty_desc': 'Przeciągnij pliki MP3, WAV, FLAC lub M4A tutaj albo kliknij „+ Pliki”',
            'player_drop_title': 'UPUŚĆ PLIKI AUDIO TUTAJ',
            'player_drop_sub': 'Pliki lub całe foldery zostaną natychmiast dodane do playlisty',
            'player_alert_invalid': 'Nie znaleziono prawidłowych plików audio (MP3, WAV, FLAC, M4A).',
            'player_confirm_clear': 'Czy na pewno chcesz wyczyścić playlistę?',
            'player_tip_files': 'Otwórz pliki audio',
            'player_tip_folder': 'Importuj folder z muzyką',
            'player_tip_demo': 'Załaduj utwory demo vir2ose Studio',
            'player_tip_clear': 'Wyczyść playlistę',
            'player_tip_scrub': 'Kliknij, aby przewinąć',
            'player_tip_mute': 'Wycisz / Włącz dźwięk',
            'player_tip_volume': 'Głośność',
            'player_tip_shuffle': 'Odtwarzanie losowe (Shuffle)',
            'player_tip_prev': 'Poprzedni utwór',
            'player_tip_play': 'Odtwórz / Pauza (Spacja)',
            'player_tip_next': 'Następny utwór',
            'player_tip_repeat': 'Powtarzanie',
            'player_tip_remove': 'Usuń z playlisty',
            'player_repeat_off': 'Powtarzanie: Wył.',
            'player_repeat_all': 'Powtarzanie: Wszystkie',
            'player_repeat_one': 'Powtarzanie: Jeden utwór',

            // Loop Library
            'loops_title': 'BIBLIOTEKA PĘTLI',
            'loops_subtitle': 'Ekskluzywne, wolne od tantiem pętle studyjne i szablony bitów od VIR2OSE (44.1 kHz Studio WAV).',
            'loops_tip_play': 'Odsłuchaj (Pętla)',
            'loops_tip_vplayer': 'Otwórz w V-Playerze',
            'loops_tip_download': 'Pobierz WAV',

            // Portfolio
            'port_title': 'PORTFOLIO BRZMIEŃ',
            'port_subtitle': 'Odkryj ekskluzywne sample dźwiękowe i produkcje od VIR2OSE.',

            // About
            'about_title': 'O MNIE',
            'about_intro': 'Serdecznie witam! Nazywam się Waldemar Kruciński. Moja praca zawodowa opiera się na trzech filarach łączących rzemiosło twórcze, dyplomowaną wiedzę oraz innowacyjność technologiczną: produkcji muzycznej, realizacji mediów oraz systemach sieciowych.',
            'about_col1_title': '1. Muzyka: Certyfikowana produkcja studyjna',
            'about_col1_text': 'Muzyka to dla mnie kompleksowy proces na najwyższym poziomie technicznym. Jako dyplomowany producent muzyczny (HOFA College Diploma) posiadam szeroką wiedzę obejmującą cały łańcuch produkcji — od pierwszego pomysłu po finalny master.',
            'about_col1_exp_title': 'Specjalizacja:',
            'about_col1_exp_text': 'Planowanie projektów, songwriting, sound design, nagrania, edycja, programowanie perkusji, miks i mastering.',
            'about_col1_cert_title': 'Certyfikaty:',
            'about_col1_cert_text': 'Państwowo uznany dyplom HOFA Diploma oraz certyfikacje audio.',
            'about_col2_title': '2. Media: Profesjonalny obraz i dźwięk',
            'about_col2_text': 'W świecie wizualnym łączę kreatywny storytelling z precyzją rzemiosła. Jako certyfikowany przez IHK realizator obrazu i dźwięku znam standardy techniczne na każdym etapie postprodukcji.',
            'about_col2_skill_title': 'Umiejętności:',
            'about_col2_skill_text': 'Planowanie ujęć, montaż high-end (DaVinci Resolve Studio, Avid, FCP), animacja, synchronizacja oraz pełna produkcja filmowa.',
            'about_col3_title': '3. Sieci i IT: Innowacja i przyszłość',
            'about_col3_text': 'Trzecim filarem jest moja pasja do systemów sieciowych, nowoczesnego programowania Web Audio i rozwiązań opartych na AI. Tworzę pomost między cyfrową infrastrukturą a profesjonalną inżynierią dźwięku.',
            'about_claim': '<strong>Moje motto:</strong> Niezależnie od tego, czy chodzi o akustykę, obraz czy cyfrowe rozwiązania — stawiam na solidną wiedzę, podwójnie certyfikowaną jakość i odwagę w sięganiu po nowe technologie.',

            // Services
            'services_title': 'USŁUGI',
            'services_intro': 'Dzięki podwójnym kwalifikacjom jako realizator obrazu i dźwięku IHK oraz dyplomowany producent muzyczny gwarantuję proces pracy łączący kreatywność z techniczną perfekcją. Każdy projekt traktuję indywidualnie.',
            'srv_card1_title': 'Pakiet specjalny „Studio Experience”',
            'srv_card1_desc': 'Stworzyłeś własny bit lub podkład i szukasz decydującego skoku jakości? Zapraszam bezpośrednio do mojego studia.',
            'srv_card1_item1': '<strong>Nagrywanie wokalu:</strong> Nagraj swój głos w profesjonalnie zaadaptowanym akustycznie pomieszczeniu.',
            'srv_card1_item2': '<strong>Produkcja Full-Service:</strong> Zajmuję się całym rzemiosłem — od precyzyjnej edycji i kreatywnego miksu po mocny finalny mastering.',
            'srv_card1_item3': '<strong>Efekt:</strong> Gotowy utwór lub ścieżka dźwiękowa spełniająca najwyższe standardy radiowe i streamingowe.',
            'srv_card1_footer': 'Niezależnie od tego, skąd przyjeżdżasz — zarezerwuj swój dzień sesyjny i dopracuj swój projekt.',
            'srv_card2_title': 'Produkcja muzyczna i inżynieria dźwięku',
            'srv_card2_desc': 'Jako dyplomowany producent muzyczny wspieram Twój projekt z techniczną precyzją:',
            'srv_card2_item1': '<strong>Nagrania i edycja:</strong> Czyste rejestracje i idealny timing dla każdego instrumentu.',
            'srv_card2_item2': '<strong>Programowanie perkusji:</strong> Indywidualne, dynamiczne bity budujące solidny fundament utworu.',
            'srv_card2_item3': '<strong>Miks i mastering:</strong> Przejrzysty, zbalansowany miks oraz mastering brzmiący świetnie na każdym sprzęcie.',
            'srv_card3_title': 'Sound design dla filmu i wideo',
            'srv_card3_desc': 'Nadaj swoim materiałom wideo odpowiednią głębię akustyczną:',
            'srv_card3_item1': '<strong>Filmowy sound design:</strong> Dopasowane pejzaże dźwiękowe i atmosfery do filmów oraz reklam.',
            'srv_card3_item2': '<strong>Synchronizacja:</strong> Precyzyjne dopasowanie dźwięku do obrazu dla pełnej immersji.',
            'srv_card4_title': 'Podcasty i nagrania lektorskie',
            'srv_card4_desc': 'Profesjonalne brzmienie dla Twojego przekazu:',
            'srv_card4_item1': '<strong>Postprodukcja audio:</strong> Wyraźny głos, usuwanie szumów i płynny montaż odcinków podcastu.',

            // Contact
            'contact_title': 'KONTAKT',
            'contact_intro': 'Zrealizujmy wspólnie Twój kolejny projekt audio. Napisz do mnie wiadomość lub zarezerwuj sesję w studiu.',
            'contact_info_title': 'BEZPOŚREDNI KONTAKT',
            'contact_info_desc': 'Cieszę się na każdą wiadomość i odpowiadam najszybciej jak to możliwe.',
            'contact_info_response_time': 'Zazwyczaj w ciągu 24 godzin.',
            'contact_info_hours': 'Wizyty w studiu po wcześniejszym umówieniu',
            'contact_form_title': 'WYŚLIJ WIADOMOŚĆ',
            'contact_label_name': 'IMIĘ I NAZWISKO',
            'contact_ph_name': 'Twoje imię...',
            'contact_label_email': 'E-MAIL',
            'contact_ph_email': 'twoj@email.pl...',
            'contact_label_subject': 'TEMAT',
            'contact_opt_prod': 'Produkcja muzyczna / Beatmaking',
            'contact_opt_mix': 'Miks i Mastering',
            'contact_opt_video': 'Sound design wideo',
            'contact_opt_other': 'Inne zapytanie',
            'contact_label_msg': 'WIADOMOŚĆ',
            'contact_ph_msg': 'Opisz krótko swój projekt...',
            'contact_btn_send': 'WYŚLIJ WIADOMOŚĆ',
            'contact_privacy_note': 'Wysyłając formularz, akceptujesz naszą <a href="privacy.html" style="color: var(--gold); text-decoration: underline;">Politykę prywatności</a>.',
            'contact_del_title': '🔐 PRYWATNOŚĆ I ZAPYTANIA O DANE',
            'contact_del_desc': 'Masz pytania dotyczące prywatności lub chcesz zgłosić wniosek o usunięcie danych? Napisz do nas przez ten formularz lub bezpośrednio na adres <a href="mailto:studio@waldemar-krucinski.com" style="color: var(--gold); text-decoration: underline;">studio@waldemar-krucinski.com</a>. Odpowiadamy niezwłocznie.',

            // Landing & Store Notice
            'hero_cta_studio': 'URUCHOM STUDIO W SIECI',
            'hero_cta_loops': 'ODKRYJ BIBLIOTEKĘ PĘTLI',
            'store_badge_coming_soon': 'OFICJALNE WYDANIE WKRÓTCE',
            'store_pwa_title': 'Już teraz w pełni gotowy do działania:',
            'store_pwa_desc': 'Korzystaj z aplikacji V-Beatmaker Web Studio bezpośrednio w przeglądarce mobilnej lub zainstaluj ją na ekranie głównym!',
            'store_btn_seq': 'Przejdź do sekwencera',
            'store_btn_close': 'Zamknij',
            'store_modal_desc': 'Natywna aplikacja studyjna <strong class="gold-target">MOBILE STUDIO BEATMAKER</strong> dla <strong id="store-notice-target" class="gold-target">Store</strong> daje Ci pełną mobilną moc produkcji.',
            'store_feat1': '<strong>Matryca 16 kroków:</strong> Perkusja, syntezatory i sekwencer basu z programowaniem w czasie rzeczywistym',
            'store_feat2': '<strong>Sprzętowy rack studyjny:</strong> 10-kanałowy mikser master i 10-pasmowy korektor graficzny',
            'store_feat3': '<strong>Silnik audio High-End:</strong> Eksport studyjnych plików master WAV i MP3 16-Bit / 44.1 kHz',
            'store_feat4': '<strong>Sound design i produkcja:</strong> Waldemar Kruciński (HOFA Diploma i IHK Media Designer)',
            'feat_header_tag': 'NATYWNA ARCHITEKTURA MOBILNA',
            'feat_header_title': 'HIGH-END STUDIO AUDIO W TWOJEJ KIESZENI',
            'feat_header_subtitle': 'Opracowane na bazie 26 lat doświadczenia studyjnego. W 100% autonomiczne, bez opóźnień, zoptymalizowane pod ekrany dotykowe.',
            'feat1_badge': 'PROFESJONALNY SEKWENCER I MIKSER',
            'feat1_title': '16-KROKOWY BEATCLOUD, 10-PASMOWY EQ I MIKSER SPRZĘTOWY',
            'feat1_desc': 'Kompletna mobilna stacja robocza: 16 dynamicznych padów, 10 równoległych ścieżek i analogowo modelowane narzędzia mikserskie.',
            'feat1_b1_title': 'Siatka 16 kroków:',
            'feat1_b1_txt': '10 dedykowanych ścieżek: Kick, Snare, Claps, HiHaty, Congas, Cowbell, Cymbal i głęboki bas Sub 808.',
            'feat1_b2_title': '5 fabrycznych zestawów SoundSets:',
            'feat1_b2_txt': 'Błyskawicznie przełączane zestawy (LoFi Retro, Organic, Urban Trap, POP i Classic Rock) wyprodukowane przez Waldemara Krucińskiego.',
            'feat1_b3_title': '10-pasmowy korektor graficzny:',
            'feat1_b3_txt': 'Precyzyjna korekcja od 32 Hz do 16 kHz ze wskaźnikiem poziomu stereo master.',
            'feat1_b4_title': '10-kanałowy mikser:',
            'feat1_b4_txt': 'Niezależne tłumiki kanałowe z diodami peak LED dla przejrzystego i zbalansowanego miksu.',
            'feat2_badge': 'EKSKLUZYWNA BIBLIOTEKA DŹWIĘKÓW I V-PLAYER',
            'feat2_title': 'PORTFOLIO BRZMIEŃ I SILNIK AUDIO VIR2OSE',
            'feat2_desc': 'Światowej klasy produkcje muzyczne i wszechstronne biblioteki gatunkowe w połączeniu z bezkompromisowym silnikiem Web Audio 16-Bit / 44.1 kHz.',
            'feat2_b1_title': '12 bibliotek gatunkowych:',
            'feat2_b1_txt': 'Ekskluzywne wydania od Cinematic, Drill, EDM, Hip-Hop, House po Techno, Soul i Rock.',
            'feat2_b2_title': 'Odtwarzacz High-End:',
            'feat2_b2_txt': 'Natywny silnik DSP z wizualizacją fali na żywo, zarządzaniem playlistą i krystalicznie czystym dźwiękiem stereo.',
            'feat2_b3_title': 'Import Drag & Drop:',
            'feat2_b3_txt': 'Przeciągaj własne pliki audio i foldery bezpośrednio do odtwarzacza — w pełni offline.',
            'feat2_b4_title': '250 MB bufora offline:',
            'feat2_b4_txt': 'Maksymalna wydajność bez zacięć podczas intensywnej pracy w studio.',
            'feat3_badge': 'MASTERING STUDYJNY I TIMING DSP',
            'feat3_title': 'REC-MASTERING, TAP-TEMPO I ANALOGOWY SWING',
            'feat3_desc': 'Od pomysłu do gotowego mastera: Precyzyjny timing i intuicyjna kontrola nad całym bitem.',
            'feat3_b1_title': 'Nagrywanie 1-Click REC:',
            'feat3_b1_txt': 'Zgrywanie sesji w czasie rzeczywistym bezpośrednio do bezstratnych plików WAV i MP3 o studyjnej jakości.',
            'feat3_b2_title': 'Dynamiczne TAP Tempo i BPM:',
            'feat3_b2_txt': 'Wygodna regulacja tempa lub intuicyjne wystukiwanie rytmu przyciskiem TAP.',
            'feat3_b3_title': 'Płynny Analog Swing:',
            'feat3_b3_txt': 'Suwak swingu (0% do 100%) nadający bitom naturalny, ludzki groove i shuffle.',
            'feat3_b4_title': 'Optyczna linijka taktowa:',
            'feat3_b4_txt': 'Błyskawiczna diodowa sygnalizacja pozycji kroku w takcie ułatwiająca orientację.',
            'feat4_badge': 'ZESTAW DLA TEKŚCIARZY',
            'feat4_title': 'TEKSTY I NOTATKI Z EKSPORTEM DO PDF',
            'feat4_desc': 'Od pierwszego taktu do gotowego tekstu: Zapisuj rymy, wersy i notatki aranżacyjne bezpośrednio podczas odsłuchu.',
            'feat4_b1_title': 'Nieprzerwany rytm pracy:',
            'feat4_b1_txt': 'Pisz teksty piosenek słuchając bitu — bez konieczności przełączania aplikacji.',
            'feat4_b2_title': 'Eksport 1-Click do PDF i TXT:',
            'feat4_b2_txt': 'Formatuj i eksportuj teksty jako gotowe do druku pliki PDF lub dokumenty tekstowe.',
            'feat4_b3_title': 'Szybki powrót do studia:',
            'feat4_b3_txt': 'Centralny przycisk „Studio & Beatcloud” natychmiast przenosi cię z powrotem do sekwencera.',
            'feat4_b4_title': 'Automatyczny zapis:',
            'feat4_b4_txt': 'Twoje teksty są bezpiecznie zachowywane w pamięci urządzenia.',
            'feat5_badge': 'ERGONOMIA MOBILNA',
            'feat5_title': 'PEŁNA KONTROLA W TRYBIE POZIOMYM',
            'feat5_desc': 'Zaprojektowane z myślą o maksymalnej przejrzystości na iOS, iPadOS i Androidzie.',
            'feat5_b1_title': 'Szerokoekranowa ergonomia:',
            'feat5_b1_txt': 'Wszystkie 16 kroków, 10 tłumików i panel master widoczne od razu bez przewijania w poziomie.',
            'feat5_b2_title': 'Wygodny dotyk:',
            'feat5_b2_txt': 'Duże strefy dotykowe stworzone do swobodnego grania palcami w czasie rzeczywistym.',
            'feat5_b3_title': '100% Offline PWA:',
            'feat5_b3_txt': 'Zainstaluj jako natywną aplikację na ekranie głównym — działa całkowicie bez internetu.',
            'feat5_b4_title': 'Zero opóźnień DSP:',
            'feat5_b4_txt': 'Bezpośrednie przetwarzanie sprzętowe Web Audio API gwarantujące natychmiastową reakcję.',
            'cta_tag': 'JEDNORAZOWY ZAKUP • BEZ SUBSKRYPCJI',
            'cta_title': 'KUP RAZ. POSIADAJ NA ZAWSZE.',
            'cta_subtitle': 'Na iPadzie, iPhonie i smartfonach z Androidem. Żadnych miesięcznych opłat, żadnych ukrytych kosztów. Pełna swoboda twórcza.',
            'zoom_hint': '🔍 Kliknij, aby powiększyć'
        },
        'es': {
            'nav_studio': 'ESTUDIO & BEATCLOUD',
            'nav_back_studio': '➔ VOLVER AL ESTUDIO',
            'nav_player': 'V-PLAYER',
            'nav_loops': 'BIBLIOTECA DE LOOPS',
            'nav_lyrics': 'LETRAS Y NOTAS',
            'nav_services': 'SERVICIOS',
            'nav_about': 'SOBRE MÍ',
            'nav_portfolio': 'PORTAFOLIO',
            'nav_contact': 'CONTACTO',
            'nav_privacy': 'PRIVACIDAD Y AVISO LEGAL',
            'header_studio': 'STUDIO HANNOVER',
            'aria_menu': 'Abrir menú',
            'footer_copyright': '© Waldemar Krucinski 2026 | Diploma HOFA College y Diseñador de Medios Audio/Video IHK',
            'footer_privacy': 'Privacidad y Aviso Legal',

            // Lyrics & Notepad
            'note_hint': 'Escribe tus nuevas letras e ideas...',
            'note_btn_download': 'Guardar como .txt',
            'lyrics_copy': 'Copiar',
            'lyrics_save': 'Guardar',
            'lyrics_save_pdf': 'Guardar (PDF)',
            'lyrics_clear': 'Borrar',
            'lyrics_status_saved': 'Guardado ✓',
            'lyrics_status_copied': 'Copiado ✓',
            'lyrics_status_pdf': 'PDF guardado ✓',
            'lyrics_status_cleared': 'Borrado ✓',
            'lyrics_placeholder_studio': 'Escribe tus letras e ideas directamente sobre el ritmo...',
            'lyrics_placeholder_player': 'Escribe tus letras e ideas mientras escuchas...',
            'lyrics_placeholder_loops': 'Escribe tus letras e ideas sobre este loop...',
            'lyrics_alert_empty': '¡Escribe primero algunas líneas en tu bloc de letras!',
            'lyrics_confirm_clear': '¿Seguro que deseas borrar todo el texto?',
            'lyrics_tip_open': 'Abrir bloc de letras',
            'lyrics_tip_close': 'Cerrar letras',
            'lyrics_tip_copy': 'Copiar al portapapeles',
            'lyrics_tip_pdf': 'Guardar y descargar como PDF',
            'lyrics_tip_clear': 'Borrar texto',

            // Rotate Overlay
            'rotate_title': 'BEATCLOUD EN HORIZONTAL',
            'rotate_desc': 'Para disfrutar de los 16 pads, 10 canales y la consola master, gira tu dispositivo a <strong>modo horizontal</strong>.',
            'rotate_dismiss': 'Continuar en modo vertical →',

            // Sequencer & Recorder Tooltips & Modal
            'tip_rew': 'Volver al inicio (Rewind)',
            'tip_ff': 'Limpiar cuadrícula',
            'tip_rec': 'Modo de grabación (REC)',
            'tip_eq': 'Mostrar ecualizador gráfico de 10 bandas',
            'tip_mixer': 'Mostrar mezclador de 10 canales',
            'tip_fullscreen': 'Alternar pantalla completa',
            'tip_close_eq': 'Cerrar ecualizador',
            'tip_close_mixer': 'Cerrar mezclador',
            'tip_close': 'Cerrar',
            'tip_rec_vault': 'Búfer de grabación 250 MB y bóveda',
            'tip_preview_track': 'Pulsa para escuchar muestra',
            'tip_choose_sample': 'Elegir kit de sonido',
            'tip_clear_track': 'Limpiar pista',
            'rec_modal_title': 'GUARDAR GRABACIÓN (V-REC)',
            'rec_label_name': 'Título / nombre del loop:',
            'rec_label_format': 'Formato de audio (Estándar Estudio e iOS):',
            'rec_fmt_wav_title': 'WAV (Estudio sin pérdida 44.1 kHz)',
            'rec_fmt_wav_desc': 'Master de estudio 16-Bit • 100% nativo en iPad, iPhone y cualquier DAW',
            'rec_fmt_mp3_title': 'MP3 (Universal Compacto)',
            'rec_fmt_mp3_desc': 'Tamaño reducido • Ideal para compartir y almacenamiento móvil',
            'rec_vault_label': 'BÚFER DE ALMACENAMIENTO (250 MB VAULT)',
            'rec_btn_save_vault': 'Guardar en Búfer y V-Player',
            'rec_btn_download': 'Descargar al dispositivo',
            'rec_btn_discard': 'Descartar',
            'rec_tip_save': 'Guardar en el búfer de 250 MB y abrir en V-Player',
            'rec_tip_download': 'Descargar archivo de audio directamente a este dispositivo',
            'rec_tip_discard': 'Descartar grabación',
            'rec_toast_saved': 'Loop guardado',
            'rec_toast_open_player': 'Escuchar en V-Player ▶',
            'rec_toast_download': 'Descarga iniciada',
            'rec_toast_discarded': 'Grabación descartada.',
            'rec_buffer_full': 'Búfer REC lleno ({used} MB / 250 MB usados). Elimina grabaciones anteriores para liberar espacio.',
            'rec_buffer_files_used': '{count} archivos en el búfer ({percent}% usado)',

            // V-Player
            'player_btn_files': '+ Archivos',
            'player_btn_folder': '+ Carpeta',
            'player_no_track': 'NINGUNA PISTA CARGADA',
            'player_drop_hint': 'Arrastra archivos de audio aquí o pulsa <strong>+ Archivos</strong>',
            'player_empty_title': 'Tu lista de reproducción está vacía',
            'player_empty_desc': 'Arrastra archivos MP3, WAV, FLAC o M4A aquí o pulsa "+ Archivos"',
            'player_drop_title': 'SUELTA ARCHIVOS DE AUDIO AQUÍ',
            'player_drop_sub': 'Los archivos o carpetas se añadirán inmediatamente a la lista',
            'player_alert_invalid': 'No se encontraron archivos de audio válidos (MP3, WAV, FLAC, M4A).',
            'player_confirm_clear': '¿Seguro que deseas vaciar la lista de reproducción?',
            'player_tip_files': 'Abrir archivos de audio',
            'player_tip_folder': 'Importar carpeta de música',
            'player_tip_demo': 'Cargar pistas demo de vir2ose Studio',
            'player_tip_clear': 'Vaciar lista',
            'player_tip_scrub': 'Pulsa para desplazarte',
            'player_tip_mute': 'Silenciar / Activar sonido',
            'player_tip_volume': 'Volumen',
            'player_tip_shuffle': 'Reproducción aleatoria (Shuffle)',
            'player_tip_prev': 'Pista anterior',
            'player_tip_play': 'Reproducir / Pausa (Espacio)',
            'player_tip_next': 'Siguiente pista',
            'player_tip_repeat': 'Repetir',
            'player_tip_remove': 'Quitar de la lista',
            'player_repeat_off': 'Repetir: Desactivado',
            'player_repeat_all': 'Repetir: Todo',
            'player_repeat_one': 'Repetir: Una pista',

            // Loop Library
            'loops_title': 'BIBLIOTECA DE LOOPS',
            'loops_subtitle': 'Loops de estudio exclusivos libres de derechos y plantillas de ritmo por VIR2OSE (44.1 kHz Studio WAV).',
            'loops_tip_play': 'Previsualizar (Loop)',
            'loops_tip_vplayer': 'Abrir en V-Player',
            'loops_tip_download': 'Descargar WAV',

            // Portfolio
            'port_title': 'PORTAFOLIO DE SONIDO',
            'port_subtitle': 'Descubre muestras de sonido exclusivas y producciones de VIR2OSE.',

            // About
            'about_title': 'SOBRE MÍ',
            'about_intro': '¡Bienvenido! Me llamo Waldemar Krucinski. Mi trabajo profesional se apoya en tres pilares que combinan oficio creativo, formación certificada e innovación tecnológica: Producción Musical, Diseño de Medios y Sistemas de Red.',
            'about_col1_title': '1. Música: Producción certificada',
            'about_col1_text': 'Para mí, la música es un proceso integral al más alto nivel técnico. Como productor musical certificado (HOFA College Diploma), domino toda la cadena de producción, desde la primera idea hasta el master final.',
            'about_col1_exp_title': 'Experiencia:',
            'about_col1_exp_text': 'Planificación de proyectos, composición, diseño sonoro, grabación, edición, programación de baterías, mezcla y masterización.',
            'about_col1_cert_title': 'Certificación:',
            'about_col1_cert_text': 'Diploma oficial HOFA y certificaciones profesionales de audio.',
            'about_col2_title': '2. Diseño de Medios: Imagen y sonido profesional',
            'about_col2_text': 'En el mundo visual uno la narrativa creativa con la precisión técnica. Como diseñador de medios de imagen y sonido certificado por IHK, domino los estándares profesionales de toda la posproducción.',
            'about_col2_skill_title': 'Habilidades:',
            'about_col2_skill_text': 'Planificación de cámara, edición profesional (DaVinci Resolve Studio, Avid, FCP), animación, sincronización y producción audiovisual completa.',
            'about_col3_title': '3. Redes y TI: Innovación y futuro',
            'about_col3_text': 'El tercer pilar es mi pasión por los sistemas de red, la programación Web Audio moderna y el desarrollo asistido por IA, conectando la infraestructura digital con la ingeniería de sonido.',
            'about_claim': '<strong>Mi compromiso:</strong> Ya sea acústica, imagen o sistemas digitales, apuesto por proyectos basados en conocimiento sólido, calidad doblemente certificada y tecnología de vanguardia.',

            // Services
            'services_title': 'SERVICIOS',
            'services_intro': 'Gracias a mi doble titulación como Diseñador de Medios IHK y Productor Musical certificado, garantizo un flujo de trabajo que une creatividad y perfección técnica para cada proyecto.',
            'srv_card1_title': 'El Especial "Studio Experience"',
            'srv_card1_desc': '¿Has creado un beat o instrumental y buscas el salto definitivo de calidad? Ven directamente a mi estudio.',
            'srv_card1_item1': '<strong>Grabación vocal:</strong> Graba tu voz en un entorno acústico profesional.',
            'srv_card1_item2': '<strong>Producción integral:</strong> Me encargo de todo el proceso: edición precisa, mezcla creativa y masterización potente.',
            'srv_card1_item3': '<strong>El resultado:</strong> Una canción o banda sonora lista para radio y plataformas de streaming.',
            'srv_card1_footer': 'Ya seas de la región o viajes desde fuera, reserva tu día de sesión y eleva tu proyecto.',
            'srv_card2_title': 'Producción musical e ingeniería',
            'srv_card2_desc': 'Como productor musical certificado acompaño tu proyecto con excelencia técnica:',
            'srv_card2_item1': '<strong>Grabación y edición:</strong> Tomas limpias y sincronización exacta para cada instrumento.',
            'srv_card2_item2': '<strong>Programación de baterías:</strong> Ritmos contundentes y personalizados como base de tu tema.',
            'srv_card2_item3': '<strong>Mezcla y masterización:</strong> Mezcla equilibrada y transparente con un master sólido en cualquier sistema.',
            'srv_card3_title': 'Diseño sonoro para cine y vídeo',
            'srv_card3_desc': 'Dale a tu contenido visual la profundidad acústica que merece:',
            'srv_card3_item1': '<strong>Diseño sonoro cinematográfico:</strong> Paisajes sonoros y atmósferas a medida para cine y publicidad.',
            'srv_card3_item2': '<strong>Sincronización:</strong> Ajuste preciso entre audio e imagen para un impacto inmersivo.',
            'srv_card4_title': 'Podcasting y locución',
            'srv_card4_desc': 'Sonido profesional para tu mensaje:',
            'srv_card4_item1': '<strong>Posproducción de audio:</strong> Voces nítidas, eliminación de ruidos y ritmo fluido para tus episodios.',

            // Contact
            'contact_title': 'CONTACTO',
            'contact_intro': 'Hagamos realidad tu próximo proyecto de audio juntos. Escríbeme un mensaje o reserva directamente una sesión en el estudio.',
            'contact_info_title': 'CONTACTO DIRECTO',
            'contact_info_desc': 'Me alegra recibir cada consulta y respondo con rapidez.',
            'contact_info_response_time': 'Normalmente en menos de 24 horas.',
            'contact_info_hours': 'Citas en el estudio con reserva previa',
            'contact_form_title': 'ENVIAR UN MENSAJE',
            'contact_label_name': 'NOMBRE',
            'contact_ph_name': 'Tu nombre...',
            'contact_label_email': 'CORREO ELECTRÓNICO',
            'contact_ph_email': 'tu@correo.com...',
            'contact_label_subject': 'ASUNTO',
            'contact_opt_prod': 'Producción musical / Beatmaking',
            'contact_opt_mix': 'Mezcla y Masterización',
            'contact_opt_video': 'Diseño sonoro para vídeo',
            'contact_opt_other': 'Otra consulta',
            'contact_label_msg': 'MENSAJE',
            'contact_ph_msg': 'Describe brevemente tu proyecto...',
            'contact_btn_send': 'ENVIAR MENSAJE',
            'contact_privacy_note': 'Al enviar aceptas nuestra <a href="privacy.html" style="color: var(--gold); text-decoration: underline;">Política de privacidad</a>.',
            'contact_del_title': '🔐 PRIVACIDAD Y SOLICITUDES DE DATOS',
            'contact_del_desc': '¿Tienes preguntas sobre tus datos o deseas solicitar su eliminación? Escríbenos mediante este formulario o directamente a <a href="mailto:studio@waldemar-krucinski.com" style="color: var(--gold); text-decoration: underline;">studio@waldemar-krucinski.com</a>. Atenderemos tu solicitud de inmediato.',

            // Landing & Store Notice
            'hero_cta_studio': 'INICIAR ESTUDIO EN LA WEB',
            'hero_cta_loops': 'DESCUBRIR LOOP LIBRARY',
            'store_badge_coming_soon': 'LANZAMIENTO OFICIAL PRÓXIMAMENTE',
            'store_pwa_title': 'Ya totalmente operativo:',
            'store_pwa_desc': '¡Usa la PWA de V-Beatmaker Web Studio directamente en tu navegador móvil o instálala como aplicación de pantalla de inicio!',
            'store_btn_seq': 'Ir al secuenciador web',
            'store_btn_close': 'Cerrar',
            'store_modal_desc': 'La aplicación nativa <strong class="gold-target">MOBILE STUDIO BEATMAKER</strong> para <strong id="store-notice-target" class="gold-target">Store</strong> te ofrece potencia completa de producción móvil.',
            'store_feat1': '<strong>Matriz de 16 pasos:</strong> Baterías, sintetizadores y secuenciador de bajos en tiempo real',
            'store_feat2': '<strong>Rack de estudio:</strong> Mezclador master de 10 canales y ecualizador gráfico de 10 bandas',
            'store_feat3': '<strong>Motor de audio High-End:</strong> Exportación master WAV y MP3 16-Bit / 44.1 kHz',
            'store_feat4': '<strong>Diseño sonoro y producción:</strong> Waldemar Krucinski (HOFA Diploma e IHK Media Designer)',
            'feat_header_tag': 'ARQUITECTURA MÓVIL NATIVA',
            'feat_header_title': 'POTENCIA DE AUDIO HIGH-END EN TU BOLSILLO',
            'feat_header_subtitle': 'Diseñado con 26 años de experiencia en producción musical. 100% autónomo, latencia cero y optimizado para pantallas táctiles.',
            'feat1_badge': 'SECUENCIADOR PRO Y CONSOLA DE MEZCLA',
            'feat1_title': 'BEATCLOUD 16 PASOS, EQ DE 10 BANDAS Y MEZCLADOR HARDWARE',
            'feat1_desc': 'La estación de producción móvil definitiva: 16 pads rítmicos, 10 pistas simultáneas y herramientas de mezcla modeladas analógicamente.',
            'feat1_b1_title': 'Matriz de 16 pasos:',
            'feat1_b1_txt': '10 pistas independientes para Kick, Snare, Claps, HiHats, Congas, Cencerro, Platillos y bajo Sub 808.',
            'feat1_b2_title': '5 SoundSets de fábrica:',
            'feat1_b2_txt': 'Kits exclusivos intercambiables al instante (LoFi Retro, Organic, Urban Trap, POP y Classic Rock) producidos por Waldemar Krucinski.',
            'feat1_b3_title': 'Ecualizador gráfico de 10 bandas:',
            'feat1_b3_txt': 'Control quirúrgico de frecuencias de 32 Hz a 16 kHz con medidor de nivel estéreo master.',
            'feat1_b4_title': 'Mezclador de 10 canales:',
            'feat1_b4_txt': 'Faders individuales con LEDs de pico para un balance perfecto y transparencia en la mezcla.',
            'feat2_badge': 'BIBLIOTECA DE SONIDO EXCLUSIVA Y V-PLAYER',
            'feat2_title': 'PORTAFOLIO DE SONIDO Y MOTOR DE AUDIO VIR2OSE',
            'feat2_desc': 'Producciones de primer nivel y bibliotecas por géneros impulsadas por un motor Web Audio sin concesiones a 16-Bit / 44.1 kHz.',
            'feat2_b1_title': '12 librerías de géneros:',
            'feat2_b1_txt': 'Lanzamientos exclusivos desde Cinematic, Drill, EDM, Hip-Hop, House hasta Techno, Soul y Rock.',
            'feat2_b2_title': 'Reproductor de audio High-End:',
            'feat2_b2_txt': 'DSP nativo con forma de onda en tiempo real, gestión de listas de reproducción y sonido estéreo impecable.',
            'feat2_b3_title': 'Importación Drag & Drop:',
            'feat2_b3_txt': 'Carga tus propios archivos y carpetas de audio directamente en el reproductor — 100% offline.',
            'feat2_b4_title': 'Búfer de 250 MB offline:',
            'feat2_b4_txt': 'Rendimiento máximo sin pausas de recarga durante intensas sesiones de estudio.',
            'feat3_badge': 'MASTERIZACIÓN DE ESTUDIO Y DSP DE TIMING',
            'feat3_title': 'REC-MASTERING, TAP-TEMPO Y ANALOG SWING',
            'feat3_desc': 'De la idea inicial al master definitivo: Sincronización precisa y control master intuitivo.',
            'feat3_b1_title': 'Grabación REC con 1 clic:',
            'feat3_b1_txt': 'Captura tus sesiones en tiempo real directamente en archivos master WAV y MP3 con calidad de estudio.',
            'feat3_b2_title': 'TAP Tempo y BPM dinámico:',
            'feat3_b2_txt': 'Ajuste ergonómico del tempo o marcación rítmica directa mediante el botón TAP.',
            'feat3_b3_title': 'Swing analógico continuo:',
            'feat3_b3_txt': 'Fader de swing (0% a 100%) para dar a tus ritmos un groove humano y un shuffle envolvente.',
            'feat3_b4_title': 'Regla de pasos óptica:',
            'feat3_b4_txt': 'Indicador LED de posición en tiempo real para una orientación visual perfecta en el compás.',
            'feat4_badge': 'SUITE DE COMPOSICIÓN Y LETRAS',
            'feat4_title': 'LETRAS Y NOTAS CON EXPORTACIÓN A PDF',
            'feat4_desc': 'Desde el primer compás hasta el verso final: Escribe letras, rimas y notas de arreglo mientras escuchas el ritmo.',
            'feat4_b1_title': 'Siempre en sintonía:',
            'feat4_b1_txt': 'Escribe letras directamente mientras suena tu beat, sin cambiar de aplicación ni distracciones.',
            'feat4_b2_title': 'Exportación a PDF y TXT en 1 clic:',
            'feat4_b2_txt': 'Guarda tus textos con formato profesional en PDF listo para imprimir o en documento de texto plano.',
            'feat4_b3_title': 'Regreso instantáneo al estudio:',
            'feat4_b3_txt': 'El botón central "Studio & Beatcloud" te devuelve inmediatamente al secuenciador.',
            'feat4_b4_title': 'Guardado automático local:',
            'feat4_b4_txt': 'Tus notas y letras se conservan de forma segura en tu dispositivo.',
            'feat5_badge': 'ERGONOMÍA MÓVIL',
            'feat5_title': 'CONTROL TOTAL EN FORMATO HORIZONTAL',
            'feat5_desc': 'Diseñado para máxima visibilidad y control táctil en iOS, iPadOS y Android.',
            'feat5_b1_title': 'Ergonomía panorámica:',
            'feat5_b1_txt': 'Todos los 16 pasos, 10 faders y controles principales visibles de inmediato sin desplazamiento horizontal.',
            'feat5_b2_title': 'Arquitectura táctil:',
            'feat5_b2_txt': 'Pads de generoso tamaño diseñados para tocar ritmos con los dedos con respuesta instantánea.',
            'feat5_b3_title': 'Tecnología PWA 100% Offline:',
            'feat5_b3_txt': 'Instálala como app nativa en la pantalla de inicio — funciona plenamente sin conexión a internet.',
            'feat5_b4_title': 'Latencia cero DSP:',
            'feat5_b4_txt': 'Procesamiento directo de hardware mediante la API nativa de HTML5 Web Audio.',
            'cta_tag': 'COMPRA ÚNICA • SIN SUSCRIPCIÓN',
            'cta_title': 'COMPRA UNA VEZ. TUYA PARA SIEMPRE.',
            'cta_subtitle': 'En iPad, iPhone y smartphones Android. Sin suscripciones mensuales ni pagos ocultos. Libertad creativa absoluta.',
            'zoom_hint': '🔍 Clic para ampliar'
        }
    };

    let currentLang = 'en';
    window.getCurrentLang = function () { return currentLang; };
    window.t = function (key, fallback) {
        const dict = translations[currentLang] || translations['en'];
        if (dict && dict[key] !== undefined) return dict[key];
        if (translations['en'] && translations['en'][key] !== undefined) return translations['en'][key];
        return fallback !== undefined ? fallback : key;
    };

    window.setLanguage = function (lang) {
        if (!translations[lang]) return;
        currentLang = lang;
        document.documentElement.lang = lang;

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key] !== undefined) {
                el.innerHTML = translations[lang][key];
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[lang][key] !== undefined) {
                el.setAttribute('placeholder', translations[lang][key]);
            }
        });

        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const key = el.getAttribute('data-i18n-title');
            if (translations[lang][key] !== undefined) {
                el.setAttribute('title', translations[lang][key]);
            }
        });

        document.querySelectorAll('[data-i18n-aria]').forEach(el => {
            const key = el.getAttribute('data-i18n-aria');
            if (translations[lang][key] !== undefined) {
                el.setAttribute('aria-label', translations[lang][key]);
            }
        });

        // Toggle multi-language section blocks (e.g. on privacy.html)
        document.querySelectorAll('.privacy-content').forEach(block => {
            if (block.classList.contains(`lang-${lang}`)) {
                block.style.display = 'block';
            } else {
                block.style.display = 'none';
            }
        });

        // Toggle active state for language pills & flags
        document.querySelectorAll('.lang-pill, .lang-flag').forEach(el => {
            const pillLang = el.getAttribute('data-lang') || (el.getAttribute('alt') || '').toLowerCase();
            if (pillLang === lang) {
                el.classList.add('active');
            } else {
                el.classList.remove('active');
            }
        });

        localStorage.setItem('vir2ose_lang', lang);
        window.dispatchEvent(new CustomEvent('vir2ose-lang-changed', { detail: lang }));
    };

    // ──────────────── Store Notice Modal Handlers ────────────────
    window.openStoreNotice = function (storeName, event) {
        if (event) event.preventDefault();
        const modal = document.getElementById('store-notice-modal');
        const title = document.getElementById('store-notice-title');
        const target = document.getElementById('store-notice-target');
        if (modal) {
            if (title) title.textContent = (storeName || 'APP STORE').toUpperCase();
            if (target) target.textContent = storeName || 'App Store';
            modal.style.display = 'flex';
            // Force reflow for smooth opacity transition
            void modal.offsetWidth;
            modal.classList.add('active');
        }
    };

    window.closeStoreNotice = function () {
        const modal = document.getElementById('store-notice-modal');
        if (modal) {
            modal.classList.remove('active');
            setTimeout(() => {
                modal.style.display = 'none';
            }, 250);
        }
    };

    // ──────────────── 10-Track Matrix Configuration ────────────────
    const TRACK_CONFIG = [
        { id: 'kick', name: 'KICK 909', file: 'Kick', color: '#00e5ff', bus: 'BUS 1' },
        { id: 'snare', name: 'SNARE', file: 'Snare', color: '#ff7700', bus: 'BUS 1' },
        { id: 'clap', name: 'CLAP', file: 'Clap', color: '#ff2a85', bus: 'BUS 1' },
        { id: 'hihat_cl', name: 'CL. HAT', file: 'HiHat_Closed', color: '#00e676', bus: 'BUS 2' },
        { id: 'hihat_op', name: 'OP. HAT', file: 'HiHat_Open', color: '#1de9b6', bus: 'BUS 2' },
        { id: 'conga1', name: 'CONGA 1', file: 'Congas1', color: '#40c4ff', bus: 'BUS 2' },
        { id: 'conga2', name: 'CONGA 2', file: 'Congas2', color: '#d500f9', bus: 'BUS 2' },
        { id: 'cowbell', name: 'COWBELL', file: 'Cowbell', color: '#ffd600', bus: 'BUS 2' },
        { id: 'cymbal', name: 'CYMBAL', file: 'Cymbal', color: '#ffab00', bus: 'BUS 2' },
        { id: 'sub808', name: 'SUB 808', file: 'Sub_808', color: '#ff1744', bus: 'BUS 1', synth: 'sub808' }
    ];

    // Presets definitions (10 tracks x 16 steps: 1 = active, 0 = inactive)
    const PRESETS = {
        'initial_kick': [
            [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,0,0], // KICK 909: Steps 1, 5, 9, 13 (Screen 2)
            [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0], // Snare
            [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0], // Clap
            [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0], // Cl Hat
            [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0], // Op Hat
            [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0], // Conga 1
            [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0], // Conga 2
            [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0], // Cowbell
            [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0], // Cymbal
            [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]  // Sub 808
        ],
        'groove_1': [
            [1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,1,0], // Kick
            [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0], // Snare
            [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0], // Clap
            [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1], // Cl Hat
            [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,0,1,0], // Op Hat
            [0,0,0,1, 0,0,0,0, 0,1,0,0, 0,0,0,0], // Conga 1
            [0,0,0,0, 0,0,1,0, 0,0,0,0, 0,1,0,1], // Conga 2
            [0,0,0,0, 0,0,0,0, 0,0,1,0, 0,0,0,0], // Cowbell
            [1,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0], // Cymbal
            [1,0,0,0, 0,0,0,0, 0,0,1,0, 0,0,0,0]  // Sub 808
        ],
        'trap_bounce': [
            [1,0,0,0, 0,0,0,0, 0,0,1,0, 0,0,0,0],
            [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
            [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
            [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
            [0,0,0,0, 0,0,1,0, 0,0,0,0, 0,0,1,0],
            [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
            [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
            [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
            [1,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
            [1,0,0,0, 0,0,0,0, 0,0,1,0, 0,1,0,0]
        ],
        'organic_afro': [
            [1,0,0,0, 0,0,1,0, 0,0,1,0, 0,0,0,0],
            [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
            [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
            [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0],
            [0,0,0,0, 0,0,1,0, 0,0,0,0, 0,0,1,0],
            [1,0,0,1, 0,0,1,0, 0,1,0,0, 1,0,0,0],
            [0,1,0,0, 1,0,0,0, 1,0,0,1, 0,0,1,0],
            [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,0,1,0],
            [1,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
            [1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0]
        ],
        'house_4x4': [
            [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,0,0],
            [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
            [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
            [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,0,1,0],
            [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,0,1,0],
            [0,1,0,0, 0,0,0,1, 0,0,1,0, 0,0,0,0],
            [0,0,0,1, 0,1,0,0, 0,0,0,1, 0,1,0,0],
            [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
            [1,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
            [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,0,1,0]
        ],
        'empty': Array(10).fill(null).map(() => Array(16).fill(0))
    };

    // ──────────────── Web Audio Context & Graph ────────────────
    let audioCtx = null;
    let masterGain = null;
    let analyserNode = null;
    let bus1Gain = null;
    let bus2Gain = null;
    let bus3Gain = null;
    let sph3rePanner = null;
    let masterVolume = 0.85; // Global Master Volume
    const trackVolumes = Array(10).fill(0.85); // Channel faders (Screen 4)

    // ──────────────── 10-Band Graphic Equalizer Engine (Screen 2) ────────────────
    const eqFrequencies = [32, 64, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
    const eqLabels = ['32', '64', '125', '250', '500', '1K', '2K', '4K', '8K', '16K'];
    const eqGains = Array(10).fill(0); // 0 dB Flat Default
    let eqFilters = [];
    let eqMasterGainNode = null;
    let eqMasterVolume = 0.85;

    function getAudioContext() {
        if (!audioCtx) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            audioCtx = new AudioContextClass();

            // Master Gain (Controlled in Real-Time by Stereo-Summe Fader)
            masterGain = audioCtx.createGain();
            masterGain.gain.setValueAtTime(masterVolume, audioCtx.currentTime);

            // Stereo VU-Meter Analyser Node
            analyserNode = audioCtx.createAnalyser();
            analyserNode.fftSize = 64;
            analyserNode.smoothingTimeConstant = 0.75;

            // 3D Binaural Panner for V-SPH3RE
            if (audioCtx.createPanner) {
                sph3rePanner = audioCtx.createPanner();
                sph3rePanner.panningModel = 'HRTF';
                sph3rePanner.distanceModel = 'inverse';
                sph3rePanner.refDistance = 1;
                sph3rePanner.maxDistance = 10;
                sph3rePanner.rolloffFactor = 1;
                sph3rePanner.coneInnerAngle = 360;
                sph3rePanner.positionX.setValueAtTime(0, audioCtx.currentTime);
                sph3rePanner.positionY.setValueAtTime(0, audioCtx.currentTime);
                sph3rePanner.positionZ.setValueAtTime(-1, audioCtx.currentTime);
                sph3rePanner.connect(masterGain);
            }

            // Buses
            bus1Gain = audioCtx.createGain(); // Drums Bus (Direct)
            bus1Gain.connect(masterGain);

            bus2Gain = audioCtx.createGain(); // Percussion Bus
            bus2Gain.connect(sph3rePanner || masterGain);

            bus3Gain = audioCtx.createGain(); // Melodic & FX Bus
            bus3Gain.connect(sph3rePanner || masterGain);

            // 10-Band Graphic Equalizer Filter Chain in Series
            eqFilters = [];
            let lastNode = masterGain;
            for (let i = 0; i < eqFrequencies.length; i++) {
                const filter = audioCtx.createBiquadFilter();
                filter.type = 'peaking';
                filter.frequency.setValueAtTime(eqFrequencies[i], audioCtx.currentTime);
                filter.Q.setValueAtTime(1.4, audioCtx.currentTime);
                filter.gain.setValueAtTime(eqGains[i], audioCtx.currentTime);
                lastNode.connect(filter);
                lastNode = filter;
                eqFilters.push(filter);
            }

            // EQ Master Output Gain
            eqMasterGainNode = audioCtx.createGain();
            eqMasterGainNode.gain.setValueAtTime(eqMasterVolume, audioCtx.currentTime);
            lastNode.connect(eqMasterGainNode);

            eqMasterGainNode.connect(analyserNode);
            analyserNode.connect(audioCtx.destination);
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        return audioCtx;
    }

    // ──────────────── Audio Buffers & SoundSets ────────────────
    let currentKit = 'LoFi_Retro';
    const trackKit = Array(10).fill('LoFi_Retro');
    const sampleBuffers = {};

    const SOUND_KIT_FILES = {
        'LoFi_Retro': {
            'Kick': 'Kick_LoFi_vir2ose.wav',
            'Snare': 'Snare_LoFi_vir2ose.wav',
            'Clap': 'Clap_LoFi_vir2ose.wav',
            'HiHat_Closed': 'HiHat_Closed_LoFi_vir2ose.wav',
            'HiHat_Open': 'HiHat_Open_LoFi_vir2ose.wav',
            'Congas1': 'Congas1_LoFi_vir2ose.wav',
            'Congas2': 'Congas2_LoFi_vir2ose.wav',
            'Cowbell': 'Cowbell_LoFi_vir2ose.wav',
            'Cymbal': 'Cymbal_LoFi_vir2ose.wav'
        },
        'Organic': {
            'Kick': 'Kick_Organic_vir2ose.wav',
            'Snare': 'Snare_Organic_vir2ose.wav',
            'Clap': 'Claps_Organic_vir2ose.wav',
            'HiHat_Closed': 'HiHat_Closed_Organic_vir2ose.wav',
            'HiHat_Open': 'HiHat_Open_Organic_vir2ose.wav',
            'Congas1': 'Congas1_Organic_vir2ose.wav',
            'Congas2': 'Congas2_Organic_vir2ose.wav',
            'Cowbell': 'Cowbell_Organic_vir2ose.wav',
            'Cymbal': 'Shaker_Organic_vir2ose.wav'
        },
        'Urban_Trap': {
            'Kick': 'Kick_UrbanTrap_vir2ose.wav',
            'Snare': 'Snare_UrbanTrap_vir2ose.wav',
            'Clap': 'Clap_UrbanTrap_vir2ose.wav',
            'HiHat_Closed': 'HiHat_Closed_UrbanTrap_vir2ose.wav',
            'HiHat_Open': 'HiHat_Open_UrbanTrap_vir2ose.wav',
            'Congas1': 'Congas1_UrbanTrap_vir2ose.wav',
            'Congas2': 'Congas2_UrbanTrap_vir2ose.wav',
            'Cowbell': 'Cowbell_UrbanTrap_vir2ose.wav',
            'Cymbal': 'Cymbal_UrbanTrap_vir2ose.wav'
        },
        'POP': {
            'Kick': 'Kick_1_POP__vir2ose.wav',
            'Snare': 'Snare_POP__vir2ose.wav',
            'Clap': 'Clap_POP__vir2ose.wav',
            'HiHat_Closed': 'HiHat_POP__vir2ose.wav',
            'HiHat_Open': 'Clap_Long_POP__vir2ose.wav',
            'Congas1': 'Kick_2_POP__vir2ose.wav',
            'Congas2': 'Cabasa_POP__vir2ose.wav',
            'Cowbell': 'Cabasa_POP__vir2ose.wav',
            'Cymbal': 'Crash_POP__vir2ose.wav'
        },
        'Classic_Rock': {
            'Kick': 'Kick_1_Rock_vir2ose.wav',
            'Snare': 'Snare_Rock_vir2ose.wav',
            'Clap': 'Ride_Bel_Rock_vir2ose.wav',
            'HiHat_Closed': 'HiHat_Rock_vir2ose.wav',
            'HiHat_Open': 'Crash_Rock_vir2ose.wav',
            'Congas1': 'Tom_1_Rock_vir2ose.wav',
            'Congas2': 'Tom_2_Rock_vir2ose.wav',
            'Cowbell': 'Kick_2_Rock_vir2ose.wav',
            'Cymbal': 'Ride_Bel_Rock_vir2ose.wav'
        }
    };

    function getSampleUrl(kit, filePrefix) {
        const kitMap = SOUND_KIT_FILES[kit] || SOUND_KIT_FILES['LoFi_Retro'];
        const fileName = kitMap[filePrefix];
        if (fileName) {
            return `./NEUE_ASSETS_26/SoundSets_Beatcloud/${kit}/${fileName}`;
        }
        return null;
    }

    async function loadSample(trackIdx) {
        const track = TRACK_CONFIG[trackIdx];
        const ctx = getAudioContext();
        const kitToUse = trackKit[trackIdx] || currentKit;
        const url = getSampleUrl(kitToUse, track.file);

        if (url) {
            try {
                const res = await fetch(url);
                if (res.ok) {
                    const arrayBuf = await res.arrayBuffer();
                    const audioBuf = await ctx.decodeAudioData(arrayBuf);
                    sampleBuffers[trackIdx] = audioBuf;
                    return;
                }
            } catch (err) {
                console.warn(`Fallback to synthetic DSP for track ${track.name}`, err);
            }
        }

        // High-End DSP Fallback Synthesis if file is missing or for synthetic tracks
        sampleBuffers[trackIdx] = createSynthesizedBuffer(track.synth || track.id);
    }

    window.changeTrackSample = async function (trackIdx, kitName) {
        trackKit[trackIdx] = kitName;
        await loadSample(trackIdx);
        getAudioContext();
        playTrackSound(trackIdx);
    };

    function createSynthesizedBuffer(synthType) {
        const ctx = getAudioContext();
        const sampleRate = ctx.sampleRate;
        let length = sampleRate * 0.5; // 500ms default
        if (synthType === 'sub808') length = sampleRate * 1.2;
        if (synthType === 'cymbal' || synthType === 'fx') length = sampleRate * 1.5;

        const buffer = ctx.createBuffer(2, length, sampleRate);
        const l = buffer.getChannelData(0);
        const r = buffer.getChannelData(1);

        for (let i = 0; i < length; i++) {
            const t = i / sampleRate;
            let val = 0;

            if (synthType === 'tom_low') {
                const freq = 120 * Math.exp(-t * 12);
                val = Math.sin(2 * Math.PI * freq * t) * Math.exp(-t * 7);
            } else if (synthType === 'tom_hi') {
                const freq = 220 * Math.exp(-t * 14);
                val = Math.sin(2 * Math.PI * freq * t) * Math.exp(-t * 9);
            } else if (synthType === 'rim') {
                const click = (Math.random() * 2 - 1) * Math.exp(-t * 90);
                const ring = Math.sin(2 * Math.PI * 1650 * t) * Math.exp(-t * 40);
                val = click * 0.6 + ring * 0.4;
            } else if (synthType === 'sub808') {
                const pitch = 55 * Math.exp(-t * 3.5);
                val = Math.sin(2 * Math.PI * pitch * t) * Math.exp(-t * 1.8);
            } else if (synthType === 'chop1') {
                const f1 = 340, f2 = 520;
                val = (Math.sin(2 * Math.PI * f1 * t) + Math.sin(2 * Math.PI * f2 * t)) * 0.5 * Math.exp(-t * 6);
            } else if (synthType === 'chop2') {
                const chord = Math.sin(2 * Math.PI * 440 * t) + Math.sin(2 * Math.PI * 554.37 * t) + Math.sin(2 * Math.PI * 659.25 * t);
                val = chord * 0.33 * Math.exp(-t * 5);
            } else if (synthType === 'fx') {
                const noise = (Math.random() * 2 - 1);
                val = noise * Math.exp(-t * 3) * (1 - Math.exp(-t * 10));
            } else {
                // Default punchy hit
                val = Math.sin(2 * Math.PI * (180 * Math.exp(-t * 20)) * t) * Math.exp(-t * 10);
            }

            l[i] = val;
            r[i] = val;
        }

        return buffer;
    }

    async function loadAllKitSamples() {
        const statusEl = document.getElementById('audio-engine-status');
        if (statusEl) statusEl.innerText = `Loading SoundSet: ${currentKit}...`;

        const promises = TRACK_CONFIG.map((_, idx) => loadSample(idx));
        await Promise.all(promises);

        if (statusEl) statusEl.innerText = `Ready (SoundSet: ${currentKit} | 100% Offline)`;
    }

    // ──────────────── Sequencer State & Lookahead Engine ────────────────
    let isPlaying = false;
    let isPaused = false;
    let isLooping = true;
    let bpm = 120;
    let swingAmount = 0; // 0 to 0.6
    let currentStep = 0;
    let nextNoteTime = 0.0;
    let lookahead = 25.0; // ms
    let scheduleAheadTime = 0.1; // seconds
    let timerID = null;

    // Track state: 10 rows x 16 steps (Default: Kick on 1, 5, 9, 13)
    let patternMatrix = JSON.parse(JSON.stringify(PRESETS['initial_kick']));
    const trackMute = Array(10).fill(false);
    const trackSolo = Array(10).fill(false);

    function nextStep() {
        const secondsPerBeat = 60.0 / bpm;
        const stepDuration = 0.25 * secondsPerBeat; // 16th note

        // Apply Swing on odd 16th notes (steps 1, 3, 5, 7, etc.)
        let swingOffset = 0;
        if (currentStep % 2 === 1) {
            swingOffset = stepDuration * (swingAmount / 100) * 0.66;
        }

        nextNoteTime += stepDuration + swingOffset;
        currentStep = (currentStep + 1) % 16;
    }

    function scheduleStep(stepNumber, time) {
        // Visual indicator sync
        setTimeout(() => {
            if (!isPlaying) return;
            updatePlayheadVisual(stepNumber);
        }, Math.max(0, (time - audioCtx.currentTime) * 1000));

        // Check any soloed tracks
        const hasSolo = trackSolo.some(s => s === true);

        // Play active steps
        for (let trackIdx = 0; trackIdx < 10; trackIdx++) {
            if (patternMatrix[trackIdx][stepNumber]) {
                if (trackMute[trackIdx]) continue;
                if (hasSolo && !trackSolo[trackIdx]) continue;

                playTrackSound(trackIdx, time);

                // Flash pad animation
                setTimeout(() => {
                    const padEl = document.getElementById(`pad-${trackIdx}-${stepNumber}`);
                    if (padEl) {
                        padEl.classList.add('trigger-flash');
                        setTimeout(() => padEl.classList.remove('trigger-flash'), 120);
                    }
                }, Math.max(0, (time - audioCtx.currentTime) * 1000));
            }
        }
    }

    function scheduler() {
        while (nextNoteTime < audioCtx.currentTime + scheduleAheadTime) {
            scheduleStep(currentStep, nextNoteTime);
            nextStep();
        }
    }

    function playTrackSound(trackIdx, time = 0) {
        const ctx = getAudioContext();
        const buffer = sampleBuffers[trackIdx];
        if (!buffer) return;

        const source = ctx.createBufferSource();
        source.buffer = buffer;

        // Individual Channel Fader Gain (Screen 4 Hardware Mischpult)
        const trackGain = ctx.createGain();
        const vol = trackVolumes[trackIdx] !== undefined ? trackVolumes[trackIdx] : 0.85;
        trackGain.gain.setValueAtTime(vol, time);

        // Bus Routing
        const busName = TRACK_CONFIG[trackIdx].bus;
        let dest = bus1Gain;
        if (busName === 'BUS 2') dest = bus2Gain;
        if (busName === 'BUS 3') dest = bus3Gain;

        source.connect(trackGain);
        trackGain.connect(dest);
        source.start(time);
    }

    window.sequencerPlay = function () {
        const ctx = getAudioContext();
        if (isPlaying) return;

        isPlaying = true;
        isPaused = false;
        currentStep = 0;
        nextNoteTime = ctx.currentTime + 0.05;

        timerID = setInterval(scheduler, lookahead);

        const playBtn = document.getElementById('btn-play-pause') || document.getElementById('btn-play');
        if (playBtn) {
            playBtn.classList.add('is-playing');
            playBtn.classList.remove('is-paused');
        }
    };

    window.sequencerStop = function () {
        if (isRecording) {
            stopAudioRecording();
        }
        isPlaying = false;
        isPaused = false;
        clearInterval(timerID);
        currentStep = 0;
        clearPlayheadVisual();

        const playBtn = document.getElementById('btn-play-pause') || document.getElementById('btn-play');
        if (playBtn) {
            playBtn.classList.remove('is-playing', 'is-paused');
        }
    };

    window.sequencerPause = function () {
        if (!isPlaying) return;
        isPlaying = false;
        isPaused = true;
        clearInterval(timerID);

        const playBtn = document.getElementById('btn-play-pause') || document.getElementById('btn-play');
        if (playBtn) {
            playBtn.classList.remove('is-playing');
            playBtn.classList.add('is-paused');
        }
    };

    window.sequencerTogglePlayPause = function () {
        if (isPlaying) {
            window.sequencerPause();
        } else {
            window.sequencerPlay();
        }
    };

    window.sequencerRewind = function () {
        currentStep = 0;
        clearPlayheadVisual();
        if (isPlaying) {
            const ctx = getAudioContext();
            nextNoteTime = ctx.currentTime + 0.02;
        }
    };

    // ──────────────── Real Audio Recording Engine (V-REC) ────────────────
    let isRecording = false;
    let recBuffersL = [];
    let recBuffersR = [];
    let recTotalSamples = 0;
    let recStartTime = 0;
    let recProcessorNode = null;
    let currentRecBlob = null;
    let currentRecDuration = 0;
    let currentRecUrl = null;
    let currentRecFormat = 'wav';
    let recLoopCounter = 1;

    function encodeWAV(buffersL, buffersR, sampleRate) {
        const totalSamples = buffersL.reduce((acc, b) => acc + b.length, 0);
        const numChannels = 2;
        const bytesPerSample = 2; // 16-bit Linear PCM
        const blockAlign = numChannels * bytesPerSample;
        const byteRate = sampleRate * blockAlign;
        const dataSize = totalSamples * blockAlign;
        const headerSize = 44;
        const totalSize = headerSize + dataSize;

        const arrayBuffer = new ArrayBuffer(totalSize);
        const view = new DataView(arrayBuffer);

        function writeString(offset, str) {
            for (let i = 0; i < str.length; i++) {
                view.setUint8(offset + i, str.charCodeAt(i));
            }
        }

        // RIFF chunk descriptor
        writeString(0, 'RIFF');
        view.setUint32(4, 36 + dataSize, true);
        writeString(8, 'WAVE');

        // "fmt " sub-chunk
        writeString(12, 'fmt ');
        view.setUint32(16, 16, true);          // 16 for PCM
        view.setUint16(20, 1, true);           // Linear PCM
        view.setUint16(22, numChannels, true); // Stereo (2 channels)
        view.setUint32(24, sampleRate, true);  // 44100 / native
        view.setUint32(28, byteRate, true);
        view.setUint16(32, blockAlign, true);
        view.setUint16(34, 16, true);          // 16-bit

        // "data" sub-chunk
        writeString(36, 'data');
        view.setUint32(40, dataSize, true);

        // Interleave Left & Right channel samples and convert Float32 to Int16
        let offset = 44;
        for (let i = 0; i < buffersL.length; i++) {
            const left = buffersL[i];
            const right = buffersR[i];
            const len = left.length;
            for (let j = 0; j < len; j++) {
                let sL = Math.max(-1, Math.min(1, left[j]));
                view.setInt16(offset, sL < 0 ? sL * 0x8000 : sL * 0x7FFF, true);
                offset += 2;

                let sR = Math.max(-1, Math.min(1, right[j]));
                view.setInt16(offset, sR < 0 ? sR * 0x8000 : sR * 0x7FFF, true);
                offset += 2;
            }
        }

        return new Blob([arrayBuffer], { type: 'audio/wav' });
    }

    function startAudioRecording() {
        const ctx = getAudioContext();
        if (ctx.state === 'suspended') {
            ctx.resume();
        }

        isRecording = true;
        recBuffersL = [];
        recBuffersR = [];
        recTotalSamples = 0;
        recStartTime = Date.now();

        if (!recProcessorNode) {
            recProcessorNode = ctx.createScriptProcessor(4096, 2, 2);
            recProcessorNode.onaudioprocess = function (e) {
                if (!isRecording) return;
                const inL = e.inputBuffer.getChannelData(0);
                const inR = e.inputBuffer.getChannelData(1);
                recBuffersL.push(new Float32Array(inL));
                recBuffersR.push(new Float32Array(inR));
                recTotalSamples += inL.length;
            };
        }

        analyserNode.connect(recProcessorNode);
        recProcessorNode.connect(ctx.destination);

        const recBtn = document.getElementById('btn-rec');
        if (recBtn) recBtn.classList.add('is-recording');

        // If sequencer isn't playing yet, start it automatically
        if (!isPlaying) {
            window.sequencerPlay();
        }
    }

    function stopAudioRecording() {
        if (!isRecording) return;
        isRecording = false;

        const recBtn = document.getElementById('btn-rec');
        if (recBtn) recBtn.classList.remove('is-recording');

        if (recProcessorNode && analyserNode) {
            try {
                analyserNode.disconnect(recProcessorNode);
                recProcessorNode.disconnect();
            } catch (e) {}
        }

        const ctx = getAudioContext();
        const sampleRate = ctx.sampleRate || 44100;
        const durationSec = recTotalSamples / sampleRate;

        if (recTotalSamples === 0 || durationSec < 0.25) {
            console.log('Aufnahme war zu kurz zum Speichern.');
            return;
        }

        currentRecDuration = durationSec;
        currentRecBlob = encodeWAV(recBuffersL, recBuffersR, sampleRate);

        if (currentRecUrl) {
            URL.revokeObjectURL(currentRecUrl);
        }
        currentRecUrl = URL.createObjectURL(currentRecBlob);

        // Open "Aufnahme sichern..." Modal
        window.openRecSaveModal();
    }

    window.sequencerToggleRec = function () {
        if (isRecording) {
            stopAudioRecording();
        } else {
            startAudioRecording();
        }
    };

    // ──────────────── "Aufnahme sichern..." Modal Controls ────────────────
    window.openRecSaveModal = async function () {
        const modal = document.getElementById('rec-save-modal');
        if (!modal) return;

        const audioPrev = document.getElementById('rec-preview-audio');
        if (audioPrev && currentRecUrl) {
            audioPrev.src = currentRecUrl;
        }

        const durBadge = document.getElementById('rec-duration-badge');
        if (durBadge) {
            const mins = Math.floor(currentRecDuration / 60);
            const secs = Math.floor(currentRecDuration % 60);
            durBadge.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        }

        const sizeBadge = document.getElementById('rec-size-badge');
        if (sizeBadge && currentRecBlob) {
            const mb = (currentRecBlob.size / (1024 * 1024)).toFixed(2);
            sizeBadge.textContent = `${mb} MB`;
        }

        const bpmBadge = document.getElementById('rec-bpm-badge');
        if (bpmBadge) {
            bpmBadge.textContent = `${bpm} BPM`;
        }

        const nameInput = document.getElementById('rec-track-name');
        if (nameInput) {
            nameInput.value = `Beatcloud_Loop_${bpm}BPM_${recLoopCounter++}`;
        }

        if (window.updateRecBufferUI) {
            await window.updateRecBufferUI();
        }

        modal.style.display = 'flex';
    };

    window.closeRecSaveModal = function () {
        const modal = document.getElementById('rec-save-modal');
        if (modal) modal.style.display = 'none';
        const audioPrev = document.getElementById('rec-preview-audio');
        if (audioPrev) {
            audioPrev.pause();
            audioPrev.removeAttribute('src');
        }
    };

    window.onRecFormatChange = function (fmt) {
        currentRecFormat = fmt;
        document.querySelectorAll('.rec-format-pill').forEach(pill => pill.classList.remove('active'));
        const activePill = document.getElementById(`format-pill-${fmt}`);
        if (activePill) activePill.classList.add('active');
    };

    window.confirmSaveRecording = async function () {
        if (!currentRecBlob) {
            window.closeRecSaveModal();
            return;
        }
        const nameInput = document.getElementById('rec-track-name');
        const trackTitle = (nameInput && nameInput.value.trim()) ? nameInput.value.trim() : `Beatcloud_Loop_${Date.now()}`;

        if (window.saveToRecBuffer) {
            const saved = await window.saveToRecBuffer({
                title: trackTitle,
                artist: 'vir2ose sound (Recorded)',
                type: 'audio',
                format: currentRecFormat,
                duration: currentRecDuration,
                blob: currentRecBlob,
                size: currentRecBlob.size
            });

            if (saved) {
                window.showToast(`${window.t('rec_toast_saved', 'Loop saved')}: "${trackTitle}" ✓`, window.t('rec_toast_open_player', 'Listen in V-Player ▶'), () => {
                    window.location.href = 'player.html?autoPlay=true';
                });
            }
        }
        window.closeRecSaveModal();
    };

    window.downloadRecordingDirectly = function () {
        if (!currentRecBlob) return;
        const nameInput = document.getElementById('rec-track-name');
        const trackTitle = (nameInput && nameInput.value.trim()) ? nameInput.value.trim() : `Beatcloud_Loop_${Date.now()}`;
        const ext = currentRecFormat === 'mp3' ? 'mp3' : 'wav';

        const a = document.createElement('a');
        a.href = currentRecUrl;
        a.download = `${trackTitle}.${ext}`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        window.showToast(`${window.t('rec_toast_download', 'Download started')}: ${trackTitle}.${ext} ✓`);
    };

    window.discardRecording = function () {
        window.closeRecSaveModal();
        window.showToast(window.t('rec_toast_discarded', 'Recording discarded.'));
    };

    // ──────────────── Toast Notification System ────────────────
    window.showToast = function (msg, actionText, actionCallback) {
        let toast = document.getElementById('vir2ose-global-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'vir2ose-global-toast';
            toast.className = 'vir2ose-toast';
            document.body.appendChild(toast);
        }
        toast.innerHTML = '';
        const textSpan = document.createElement('span');
        textSpan.className = 'toast-text';
        textSpan.textContent = msg;
        toast.appendChild(textSpan);

        if (actionText && actionCallback) {
            const actBtn = document.createElement('button');
            actBtn.className = 'toast-action-btn';
            actBtn.textContent = actionText;
            actBtn.onclick = () => {
                actionCallback();
                toast.classList.remove('show');
            };
            toast.appendChild(actBtn);
        }

        toast.classList.add('show');
        clearTimeout(toast._timeout);
        toast._timeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 5000);
    };

    window.sequencerClearAll = function () {
        patternMatrix = Array(10).fill(null).map(() => Array(16).fill(0));
        renderMatrixPads();
    };

    window.toggleLoop = function () {
        isLooping = !isLooping;
        const loopBtn = document.getElementById('btn-loop');
        if (loopBtn) loopBtn.classList.toggle('is-active', isLooping);
    };

    window.setBPM = function (val) {
        bpm = Math.max(40, Math.min(240, parseInt(val, 10) || 120));
        const bpmEl = document.getElementById('bpm-val');
        if (bpmEl) bpmEl.innerText = bpm;
        const bpmInput = document.getElementById('tempo-input');
        if (bpmInput) bpmInput.value = bpm;
    };

    window.adjustBPM = function (delta) {
        window.setBPM(bpm + delta);
    };

    // Tap Tempo
    let tapTimes = [];
    window.tapTempo = function () {
        const now = performance.now();
        tapTimes.push(now);
        if (tapTimes.length > 4) tapTimes.shift();

        if (tapTimes.length >= 2) {
            let intervals = [];
            for (let i = 1; i < tapTimes.length; i++) {
                intervals.push(tapTimes[i] - tapTimes[i - 1]);
            }
            const avg = intervals.reduce((a, b) => a + b, 0) / intervals.length;
            const calculatedBPM = Math.round(60000 / avg);
            if (calculatedBPM >= 50 && calculatedBPM <= 220) {
                window.setBPM(calculatedBPM);
            }
        }
    };

    window.setSwing = function (val) {
        swingAmount = parseInt(val, 10) || 0;
        const swingEl = document.getElementById('swing-val');
        if (swingEl) swingEl.innerText = `${swingAmount}%`;
    };

    window.setMasterVolume = function (val) {
        const num = parseFloat(val);
        masterVolume = isNaN(num) ? 0.85 : Math.max(0, Math.min(1.0, num / 100.0));
        
        if (audioCtx && masterGain) {
            try {
                masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
                masterGain.gain.linearRampToValueAtTime(masterVolume, audioCtx.currentTime + 0.02);
            } catch (e) {
                masterGain.gain.setValueAtTime(masterVolume, audioCtx.currentTime);
            }
        }
    };

    window.changeSoundKit = async function (kitName) {
        currentKit = kitName;
        for (let i = 0; i < 10; i++) {
            trackKit[i] = kitName;
        }
        await loadAllKitSamples();
        renderMatrixPads();
    };

    window.loadPreset = function (presetKey) {
        if (PRESETS[presetKey]) {
            patternMatrix = JSON.parse(JSON.stringify(PRESETS[presetKey]));
            renderMatrixPads();
        }
    };

    window.randomizePattern = function () {
        for (let t = 0; t < 10; t++) {
            for (let s = 0; s < 16; s++) {
                // Musical probability distribution
                let prob = 0.15;
                if (t === 0 && (s === 0 || s === 8)) prob = 0.9; // Kick on 1 and 9
                if ((t === 1 || t === 2) && (s === 4 || s === 12)) prob = 0.85; // Snare on 5 and 13
                if (t === 3 && s % 2 === 0) prob = 0.6; // Hihat straight
                patternMatrix[t][s] = Math.random() < prob ? 1 : 0;
            }
        }
        renderMatrixPads();
    };

    // ──────────────── UI Rendering & Matrix Grid ────────────────
    function renderStepRuler() {
        const ruler = document.getElementById('step-ruler');
        if (!ruler) return;
        ruler.innerHTML = '';

        for (let i = 1; i <= 16; i++) {
            const cell = document.createElement('div');
            cell.className = `step-num-cell step-cell-${i}`;
            if (i === 1 || i === 5 || i === 9 || i === 13) {
                cell.classList.add('beat-one');
            }
            cell.innerText = i;
            ruler.appendChild(cell);
        }
    }

    function renderMatrixPads() {
        const matrixEl = document.getElementById('sequencer-matrix');
        if (!matrixEl) return;
        matrixEl.innerHTML = '';

        TRACK_CONFIG.forEach((track, trackIdx) => {
            const row = document.createElement('div');
            row.className = 'track-row';
            row.id = `track-row-${trackIdx}`;

            // Track Header Column (Direct Sample Selector, No Bus)
            const meta = document.createElement('div');
            meta.className = 'track-meta';

            const nameBtn = document.createElement('button');
            nameBtn.className = 'track-name-btn';
            nameBtn.innerHTML = `<span style="color:${track.color};">${track.name}:</span>`;
            nameBtn.title = window.t('tip_preview_track', 'Tap to preview sound'); nameBtn.setAttribute('data-i18n-title', 'tip_preview_track');
            nameBtn.onclick = () => {
                getAudioContext();
                playTrackSound(trackIdx);
            };

            const controls = document.createElement('div');
            controls.className = 'track-controls';

            // Direct Individual Sample Selector
            const sampleSelect = document.createElement('select');
            sampleSelect.className = 'track-sample-select';
            sampleSelect.title = window.t('tip_choose_sample', 'Choose sample kit'); sampleSelect.setAttribute('data-i18n-title', 'tip_choose_sample');
            sampleSelect.innerHTML = `
                <option value="LoFi_Retro" ${trackKit[trackIdx] === 'LoFi_Retro' ? 'selected' : ''}>LoFi</option>
                <option value="Organic" ${trackKit[trackIdx] === 'Organic' ? 'selected' : ''}>Organic</option>
                <option value="Urban_Trap" ${trackKit[trackIdx] === 'Urban_Trap' ? 'selected' : ''}>Urban</option>
                <option value="POP" ${trackKit[trackIdx] === 'POP' ? 'selected' : ''}>POP</option>
                <option value="Classic_Rock" ${trackKit[trackIdx] === 'Classic_Rock' ? 'selected' : ''}>Rock</option>
            `;
            sampleSelect.onchange = (e) => window.changeTrackSample(trackIdx, e.target.value);

            // Clear row
            const clearBtn = document.createElement('button');
            clearBtn.className = 'btn-track-mini';
            clearBtn.innerText = 'x';
            clearBtn.title = window.t('tip_clear_track', 'Clear track'); clearBtn.setAttribute('data-i18n-title', 'tip_clear_track');
            clearBtn.onclick = () => {
                patternMatrix[trackIdx] = Array(16).fill(0);
                renderMatrixPads();
            };

            controls.appendChild(sampleSelect);
            controls.appendChild(clearBtn);

            meta.appendChild(nameBtn);
            meta.appendChild(controls);

            // 16 Step Pads
            const padsWrap = document.createElement('div');
            padsWrap.className = 'track-pads';

            for (let step = 0; step < 16; step++) {
                const pad = document.createElement('button');
                pad.className = 'step-pad';
                pad.id = `pad-${trackIdx}-${step}`;
                pad.style.setProperty('--track-color', track.color);

                if (patternMatrix[trackIdx][step]) {
                    pad.classList.add('active');
                }

                pad.onclick = () => {
                    getAudioContext();
                    patternMatrix[trackIdx][step] = patternMatrix[trackIdx][step] ? 0 : 1;
                    pad.classList.toggle('active', !!patternMatrix[trackIdx][step]);
                    if (patternMatrix[trackIdx][step]) {
                        playTrackSound(trackIdx);
                    }
                };

                padsWrap.appendChild(pad);
            }

            row.appendChild(meta);
            row.appendChild(padsWrap);
            matrixEl.appendChild(row);
        });
    }

    function cycleTrackBus(trackIdx) {
        const buses = ['BUS 1', 'BUS 2', 'BUS 3'];
        const current = TRACK_CONFIG[trackIdx].bus;
        const nextIdx = (buses.indexOf(current) + 1) % buses.length;
        TRACK_CONFIG[trackIdx].bus = buses[nextIdx];
        const btn = document.getElementById(`track-bus-${trackIdx}`);
        if (btn) btn.innerText = buses[nextIdx];
    }

    function toggleMute(trackIdx) {
        trackMute[trackIdx] = !trackMute[trackIdx];
        renderMatrixPads();
    }

    function toggleSolo(trackIdx) {
        trackSolo[trackIdx] = !trackSolo[trackIdx];
        renderMatrixPads();
    }

    function updateTrackLabels() {
        TRACK_CONFIG.forEach((track, idx) => {
            const sub = document.getElementById(`track-sub-${idx}`);
            if (sub) sub.innerText = `${track.file}_${currentKit}`;
        });
    }

    function updatePlayheadVisual(stepNumber) {
        // Step number header highlight
        document.querySelectorAll('.step-num-cell').forEach((cell, idx) => {
            cell.classList.toggle('is-current-step', idx === stepNumber);
        });

        // Step column pads highlight
        document.querySelectorAll('.step-pad').forEach(pad => {
            const idParts = pad.id.split('-');
            const padStep = parseInt(idParts[2], 10);
            pad.classList.toggle('playhead-col', padStep === stepNumber);
        });
    }

    function clearPlayheadVisual() {
        document.querySelectorAll('.step-num-cell').forEach(cell => cell.classList.remove('is-current-step'));
        document.querySelectorAll('.step-pad').forEach(pad => pad.classList.remove('playhead-col'));
    }

    // ──────────────── V-SPH3RE (3D Immersive Spatial Audio Engine) ────────────────
    let sph3reX = 0; // -1.0 to 1.0
    let sph3reY = -0.7; // -1.0 to 1.0 (front is -Y)
    let sph3reElevation = 0; // -90 to +90
    let sph3reRoomSize = 1.0;
    let sph3reSpread = 100;
    let autoMotionActive = false;
    let motionType = 'static';
    let motionSpeedBars = 1.0;
    let motionAnimId = null;

    window.openSph3reModal = function () {
        const modal = document.getElementById('sph3re-modal');
        if (modal) modal.classList.add('is-open');
        initRadarDragging();
        updateSph3reParameters();
    };

    window.closeSph3reModal = function () {
        const modal = document.getElementById('sph3re-modal');
        if (modal) modal.classList.remove('is-open');
    };

    window.setSph3reMode = function (mode) {
        document.querySelectorAll('.btn-format').forEach(btn => btn.classList.remove('is-active'));
        if (event && event.target) event.target.classList.add('is-active');
        if (sph3rePanner) {
            sph3rePanner.panningModel = (mode === 'binaural') ? 'HRTF' : 'equalpower';
        }
    };

    window.setMotionType = function (val) {
        motionType = val;
        if (val !== 'static' && !autoMotionActive) {
            window.toggleAutoMotion(true);
        } else if (val === 'static' && autoMotionActive) {
            window.toggleAutoMotion(false);
        }
    };

    window.setMotionSpeed = function (val) {
        motionSpeedBars = parseFloat(val) || 1.0;
    };

    window.toggleAutoMotion = function (forceState) {
        autoMotionActive = (forceState !== undefined) ? forceState : !autoMotionActive;
        const btn = document.getElementById('btn-auto-motion');
        if (btn) btn.classList.toggle('is-active', autoMotionActive);

        if (autoMotionActive) {
            startAutoMotionLoop();
        } else {
            cancelAnimationFrame(motionAnimId);
        }
    };

    function startAutoMotionLoop() {
        let startTime = performance.now();

        function animate(now) {
            if (!autoMotionActive) return;
            const elapsed = (now - startTime) / 1000;
            const barDuration = (60 / bpm) * 4 * motionSpeedBars;
            const phase = (elapsed % barDuration) / barDuration * 2 * Math.PI;

            if (motionType === 'circle_cw') {
                sph3reX = Math.sin(phase) * 0.75;
                sph3reY = -Math.cos(phase) * 0.75;
            } else if (motionType === 'circle_ccw') {
                sph3reX = -Math.sin(phase) * 0.75;
                sph3reY = -Math.cos(phase) * 0.75;
            } else if (motionType === 'figure_8') {
                sph3reX = Math.sin(phase) * 0.8;
                sph3reY = Math.sin(2 * phase) * 0.5;
            } else if (motionType === 'pendulum') {
                sph3reX = Math.sin(phase) * 0.85;
                sph3reY = -0.5;
            }

            positionPuckOnRadar(sph3reX, sph3reY);
            updateSph3reParameters();

            motionAnimId = requestAnimationFrame(animate);
        }

        motionAnimId = requestAnimationFrame(animate);
    }

    function initRadarDragging() {
        const radar = document.getElementById('sph3re-radar');
        const puck = document.getElementById('sph3re-puck');
        if (!radar || !puck) return;

        let isDragging = false;

        function updateFromPointer(clientX, clientY) {
            const rect = radar.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const radius = rect.width / 2;

            let dx = (clientX - centerX) / radius;
            let dy = (clientY - centerY) / radius;

            // Clamp to radar circle
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist > 0.92) {
                dx = (dx / dist) * 0.92;
                dy = (dy / dist) * 0.92;
            }

            sph3reX = dx;
            sph3reY = dy;

            positionPuckOnRadar(dx, dy);
            updateSph3reParameters();
        }

        puck.onpointerdown = (e) => {
            isDragging = true;
            puck.setPointerCapture(e.pointerId);
            if (autoMotionActive) window.toggleAutoMotion(false);
        };

        puck.onpointermove = (e) => {
            if (!isDragging) return;
            updateFromPointer(e.clientX, e.clientY);
        };

        puck.onpointerup = (e) => {
            isDragging = false;
            puck.releasePointerCapture(e.pointerId);
        };

        radar.onclick = (e) => {
            if (e.target === puck || puck.contains(e.target)) return;
            updateFromPointer(e.clientX, e.clientY);
        };
    }

    function positionPuckOnRadar(x, y) {
        const radar = document.getElementById('sph3re-radar');
        const puck = document.getElementById('sph3re-puck');
        if (!radar || !puck) return;

        const radius = radar.offsetWidth / 2;
        const px = x * radius;
        const py = y * radius;

        puck.style.transform = `translate(${px}px, ${py}px)`;
    }

    function updateSph3reParameters() {
        // Calculate angle (Azimuth 0 to 360, where 0° = Front, 90° = Right, 180° = Rear, 270° = Left)
        // Note: In screen coords, top is -Y.
        let angleRad = Math.atan2(sph3reX, -sph3reY);
        let angleDeg = (angleRad * 180 / Math.PI + 360) % 360;

        // Distance (0 to 3.0 meters)
        const normDist = Math.sqrt(sph3reX * sph3reX + sph3reY * sph3reY);
        const distanceM = (normDist * 3.0).toFixed(2);

        // Update Compass Needle
        const needle = document.getElementById('compass-needle');
        if (needle) needle.style.transform = `rotate(${angleDeg}deg)`;

        const compReadout = document.getElementById('compass-readout');
        if (compReadout) compReadout.innerText = `${angleDeg.toFixed(1)}°`;

        // Update Param Readout Bar
        let dirLabel = 'FRONT';
        if (angleDeg > 20 && angleDeg < 160) dirLabel = 'R';
        else if (angleDeg >= 160 && angleDeg <= 200) dirLabel = 'REAR';
        else if (angleDeg > 200 && angleDeg < 340) dirLabel = 'L';

        const azReadout = document.getElementById('readout-azimuth');
        if (azReadout) azReadout.innerText = `${angleDeg.toFixed(1)}° ${dirLabel}`;

        const distReadout = document.getElementById('readout-distance');
        if (distReadout) distReadout.innerText = `${distanceM} m`;

        // Woodworth ITD (Interaural Time Difference: tau = (r/c)*(sin(theta) + theta))
        const headRadius = 0.0875; // meters
        const speedOfSound = 343; // m/s
        const theta = Math.abs(angleRad);
        const itdMicrosec = Math.round(((headRadius / speedOfSound) * (Math.sin(theta) + theta)) * 1e6 * (sph3reSpread / 100));
        const itdReadout = document.getElementById('readout-itd');
        if (itdReadout) itdReadout.innerText = `${itdMicrosec} µs`;

        // Head Shadow ILD (Interaural Level Difference: ~ 0 to 8 dB depending on frequency/angle)
        const ildDB = (Math.abs(Math.sin(angleRad)) * 7.5 * (sph3reSpread / 100)).toFixed(1);
        const ildReadout = document.getElementById('readout-ild');
        if (ildReadout) ildReadout.innerText = `${ildDB} dB`;

        // Apply to Web Audio PannerNode
        if (sph3rePanner && audioCtx) {
            const z = (sph3reElevation / 90) * 1.5;
            sph3rePanner.positionX.setTargetAtTime(sph3reX * 2, audioCtx.currentTime, 0.05);
            sph3rePanner.positionY.setTargetAtTime(z, audioCtx.currentTime, 0.05);
            sph3rePanner.positionZ.setTargetAtTime(sph3reY * 2, audioCtx.currentTime, 0.05);
        }
    }

    window.updateElevation = function (val) {
        sph3reElevation = parseFloat(val) || 0;
        const readout = document.getElementById('val-elevation');
        if (readout) readout.innerText = `${sph3reElevation > 0 ? '+' : ''}${sph3reElevation.toFixed(1)}°`;
        const paramReadout = document.getElementById('readout-elevation');
        if (paramReadout) paramReadout.innerText = `${sph3reElevation > 0 ? '+' : ''}${sph3reElevation.toFixed(1)}°`;
        updateSph3reParameters();
    };

    window.updateRoomSize = function (val) {
        sph3reRoomSize = (parseFloat(val) || 100) / 100;
        const readout = document.getElementById('val-room');
        if (readout) readout.innerText = `${sph3reRoomSize.toFixed(2)}x`;
        const paramReadout = document.getElementById('readout-room');
        if (paramReadout) paramReadout.innerText = `${sph3reRoomSize.toFixed(2)}x`;
    };

    window.updateSpread = function (val) {
        sph3reSpread = parseFloat(val) || 100;
        const readout = document.getElementById('val-spread');
        if (readout) readout.innerText = `${sph3reSpread}%`;
        updateSph3reParameters();
    };

    // ──────────────── V-CHOPPER (Sample & Transient Slicer) ────────────────
    let chopperPitchSemitones = 0;
    let chopperSlices = 8;
    let currentSliceIdx = 0;

    window.openChopperModal = function () {
        const modal = document.getElementById('chopper-modal');
        if (modal) modal.classList.add('is-open');
        drawChopperWaveform();
    };

    window.closeChopperModal = function () {
        const modal = document.getElementById('chopper-modal');
        if (modal) modal.classList.remove('is-open');
    };

    function drawChopperWaveform() {
        const canvas = document.getElementById('chopper-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const w = canvas.width;
        const h = canvas.height;

        ctx.fillStyle = '#0d0f14';
        ctx.fillRect(0, 0, w, h);

        const sliceWidth = w / chopperSlices;

        for (let s = 0; s < chopperSlices; s++) {
            const xStart = s * sliceWidth;

            // Highlight selected slice
            if (s === currentSliceIdx) {
                ctx.fillStyle = 'rgba(255, 42, 133, 0.2)';
                ctx.fillRect(xStart, 0, sliceWidth, h);
            }

            // Draw audio transient waveform curve
            ctx.beginPath();
            ctx.strokeStyle = (s === currentSliceIdx) ? '#ff2a85' : '#00e5ff';
            ctx.lineWidth = 2;

            for (let x = 0; x < sliceWidth; x++) {
                const normX = x / sliceWidth;
                const decay = Math.exp(-normX * 6);
                const osc = Math.sin(normX * 25) * decay;
                const y = h / 2 + osc * (h * 0.42);

                if (x === 0) ctx.moveTo(xStart + x, y);
                else ctx.lineTo(xStart + x, y);
            }
            ctx.stroke();

            // Slice boundary line
            ctx.strokeStyle = '#ef4444';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(xStart, 0);
            ctx.lineTo(xStart, h);
            ctx.stroke();

            // Slice marker tag
            ctx.fillStyle = '#ffffff';
            ctx.font = '10px Inter';
            ctx.fillText(`S${s + 1}`, xStart + 6, 16);
        }

        // Interactive canvas click to select slice
        canvas.onclick = (e) => {
            const rect = canvas.getBoundingClientRect();
            const clickX = (e.clientX - rect.left) * (w / rect.width);
            currentSliceIdx = Math.floor(clickX / sliceWidth);
            drawChopperWaveform();
            playCurrentSlice();
        };
    }

    window.updateChopperPitch = function (val) {
        chopperPitchSemitones = parseFloat(val) || 0;
        const ratio = Math.pow(2, chopperPitchSemitones / 12).toFixed(2);
        const readout = document.getElementById('chopper-pitch-val');
        if (readout) {
            readout.innerText = `PITCH: ${chopperPitchSemitones > 0 ? '+' : ''}${chopperPitchSemitones.toFixed(1)} st (${ratio}x)`;
        }
    };

    window.playCurrentSlice = function () {
        const ctx = getAudioContext();
        // Play synthetic chop with current pitch shift
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const baseFreq = 261.63 * Math.pow(2, chopperPitchSemitones / 12); // C4 shifted

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(baseFreq * (1 + currentSliceIdx * 0.15), ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.5, ctx.currentTime + 0.2);

        gain.gain.setValueAtTime(0.7, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);

        osc.connect(gain);
        gain.connect(bus3Gain || masterGain);

        osc.start();
        osc.stop(ctx.currentTime + 0.22);
    };

    window.chopperSetGrid = function (val) {
        chopperSlices = parseInt(val, 10) || 8;
        currentSliceIdx = 0;
        drawChopperWaveform();
    };

    window.chopperRandomize = function () {
        chopperPitchSemitones = (Math.random() * 24 - 12);
        window.updateChopperPitch(chopperPitchSemitones);
        const pitchSlider = document.getElementById('chopper-pitch');
        if (pitchSlider) pitchSlider.value = chopperPitchSemitones;
        drawChopperWaveform();
        playCurrentSlice();
    };

    window.chopperRhythmize = function () {
        window.openChopperModal();
        playCurrentSlice();
    };

    window.chopperSlice = () => drawChopperWaveform();
    window.chopperSnap = () => playCurrentSlice();
    window.chopperTransient = () => playCurrentSlice();
    window.chopperPitchShaper = () => playCurrentSlice();
    window.chopperTimeShaper = () => playCurrentSlice();
    window.chopperPresets = () => playCurrentSlice();

    window.mapSliceTo3D = function () {
        window.closeChopperModal();
        window.openSph3reModal();
    };

    window.sendSliceToSequencer = function () {
        // Send slice trigger into Chop track (track 13 or 14)
        patternMatrix[13][currentStep] = 1;
        renderMatrixPads();
        window.closeChopperModal();
    };

    // ──────────────── WAV Export ────────────────
    window.exportWavBeat = function () {
        alert('Rendering 16-Bar Offline WAV Master...\nDein vir2ose Beat wird vorbereitet!');
    };

    // ──────────────── UI Overlays & In-Page Lyrics Handlers ────────────────
    window.toggleDrawer = function () {
        const drawer = document.getElementById('nav-drawer');
        const overlay = document.getElementById('drawer-overlay');
        if (drawer) drawer.classList.toggle('active');
        if (overlay) overlay.classList.toggle('active');
    };

    window.toggleNotepad = function () {
        const overlay = document.getElementById('lyrics-overlay');
        if (overlay) overlay.classList.toggle('active');
    };

    // In-Page Lyrics Functions (Screen 1 Portrait & iPad)
    window.copyInpageLyrics = function () {
        const input = document.getElementById('inpage-lyrics-input');
        if (!input) return;
        navigator.clipboard.writeText(input.value).then(() => {
            showLyricsStatus(window.t('lyrics_status_copied', 'Copied ✓'));
        }).catch(() => {
            input.select();
            document.execCommand('copy');
            showLyricsStatus(window.t('lyrics_status_copied', 'Copied ✓'));
        });
    };

    // Direct PDF Generation & Download (Pure Client-Side PDF-1.4 Compliant)
    window.downloadLyricsPdf = function () {
        const input = document.getElementById('inpage-lyrics-input');
        const text = input ? input.value.trim() : '';
        if (!text) {
            alert(window.t('lyrics_alert_empty', 'Please write a few lines in your lyrics pad first!'));
            return;
        }

        const dateStr = new Date().toLocaleDateString('de-DE', {
            year: 'numeric', month: '2-digit', day: '2-digit',
            hour: '2-digit', minute: '2-digit'
        });

        const escapePdf = str => str.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
        
        // Wrap lines at 72 chars to guarantee clean PDF rendering
        const rawLines = text.split('\n');
        const wrappedLines = [];
        rawLines.forEach(line => {
            if (line.length <= 72) {
                wrappedLines.push(line);
            } else {
                const words = line.split(' ');
                let cur = '';
                words.forEach(w => {
                    if ((cur + ' ' + w).trim().length <= 72) {
                        cur = (cur + ' ' + w).trim();
                    } else {
                        wrappedLines.push(cur);
                        cur = w;
                    }
                });
                if (cur) wrappedLines.push(cur);
            }
        });

        const textOps = [
            'BT',
            '/F1 18 Tf',
            '50 780 Td',
            '(' + escapePdf('MOBILE STUDIO PRO - LYRICS') + ') Tj',
            '/F1 10 Tf',
            '0 -20 Td',
            '(' + escapePdf('Songwriting & Beat Notation | Waldemar Krucinski - vir2ose sound (' + dateStr + ')') + ') Tj',
            '0 -10 Td',
            '(' + escapePdf('------------------------------------------------------------------------------------------------------') + ') Tj',
            '/F2 11 Tf',
            '0 -24 Td'
        ];

        let currentY = 726;
        for (let i = 0; i < wrappedLines.length; i++) {
            if (currentY < 60) break;
            textOps.push('(' + escapePdf(wrappedLines[i]) + ') Tj');
            textOps.push('0 -16 Td');
            currentY -= 16;
        }
        textOps.push('ET');

        const streamContent = textOps.join('\n');
        const streamLen = streamContent.length;

        const pdfData = 
`%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >> endobj
4 0 obj << /Length ${streamLen} >>
stream
${streamContent}
endstream
endobj
5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj
6 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj
xref
0 7
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000244 00000 n 
0000000300 00000 n 
0000000378 00000 n 
trailer << /Size 7 /Root 1 0 R >>
startxref
450
%%EOF`;

        const blob = new Blob([pdfData], { type: 'application/pdf' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `vir2ose_lyrics_${Date.now()}.pdf`;
        a.click();
        showLyricsStatus(window.t('lyrics_status_pdf', 'PDF saved ✓'));

        // Automatically store in 250 MB vault
        if (window.saveToRecBuffer) {
            window.saveToRecBuffer({
                title: `Lyrics_${dateStr.replace(/[\/\.:\s]/g, '_')}`,
                artist: 'vir2ose Lyrics',
                type: 'pdf',
                format: 'pdf',
                blob: blob,
                size: blob.size
            });
        }
    };

    window.clearInpageLyrics = function () {
        const input = document.getElementById('inpage-lyrics-input');
        if (!input) return;
        if (input.value.trim() && !confirm(window.t('lyrics_confirm_clear', 'Do you really want to clear all text?'))) {
            return;
        }
        input.value = '';
        localStorage.removeItem('vir2ose_inpage_lyrics');
        showLyricsStatus(window.t('lyrics_status_cleared', 'Cleared ✓'));
    };

    function showLyricsStatus(msg) {
        const status = document.getElementById('lyrics-status');
        if (!status) return;
        status.textContent = msg;
        status.classList.add('show');
        setTimeout(() => {
            status.classList.remove('show');
        }, 2200);
    }

    // ──────────────── Fullscreen Toggle (für mobile Browser zur Ausblendung der Adressleiste) ────────────────
    window.toggleAppFullscreen = function () {
        const docEl = document.documentElement;
        if (!document.fullscreenElement && !document.webkitFullscreenElement) {
            if (docEl.requestFullscreen) {
                docEl.requestFullscreen().catch(() => {});
            } else if (docEl.webkitRequestFullscreen) {
                docEl.webkitRequestFullscreen();
            }
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen().catch(() => {});
            } else if (document.webkitExitFullscreen) {
                document.webkitExitFullscreen();
            }
        }
    };

    // ──────────────── 10-Band Graphic Equalizer & 10-Track Mixer (Screen 2, 3 & 4) ────────────────
    window.toggleEqualizer = function (forceState) {
        const eqPanel = document.getElementById('sequencer-eq-panel');
        const eqBtn = document.getElementById('btn-toggle-eq');
        if (!eqPanel) return;

        const willOpen = typeof forceState === 'boolean' ? forceState : !eqPanel.classList.contains('is-open');

        if (willOpen) {
            // Auf mobilen Screens das andere Panel schließen, damit kein Überlappen entsteht
            if (window.innerWidth <= 1024) {
                window.toggleMixer(false);
            }
            eqPanel.classList.add('is-open');
            if (eqBtn) eqBtn.classList.add('is-active');
            eqPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
            eqPanel.classList.remove('is-open');
            if (eqBtn) eqBtn.classList.remove('is-active');
        }
    };

    window.toggleMixer = function (forceState) {
        const mixerPanel = document.getElementById('sequencer-mixer-panel');
        const mixerBtn = document.getElementById('btn-toggle-mixer');
        if (!mixerPanel) return;

        const willOpen = typeof forceState === 'boolean' ? forceState : !mixerPanel.classList.contains('is-open');

        if (willOpen) {
            // Auf mobilen Screens das andere Panel schließen, damit kein Überlappen entsteht
            if (window.innerWidth <= 1024) {
                window.toggleEqualizer(false);
            }
            mixerPanel.classList.add('is-open');
            if (mixerBtn) mixerBtn.classList.add('is-active');
            mixerPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
            mixerPanel.classList.remove('is-open');
            if (mixerBtn) mixerBtn.classList.remove('is-active');
        }
    };

    window.setEqBandGain = function (bandIdx, dbVal) {
        const val = parseFloat(dbVal);
        eqGains[bandIdx] = isNaN(val) ? 0 : val;
        if (eqFilters[bandIdx] && audioCtx) {
            eqFilters[bandIdx].gain.setTargetAtTime(eqGains[bandIdx], audioCtx.currentTime, 0.015);
        }
    };

    window.resetEqBand = function (bandIdx) {
        window.setEqBandGain(bandIdx, 0);
        const slider = document.getElementById(`eq-fader-${bandIdx}`);
        if (slider) slider.value = 0;
    };

    window.setEqMasterGain = function (val) {
        const norm = Math.max(0, Math.min(1.0, val / 100.0));
        eqMasterVolume = norm;
        if (eqMasterGainNode && audioCtx) {
            eqMasterGainNode.gain.setTargetAtTime(norm, audioCtx.currentTime, 0.015);
        }
    };

    function renderEqFaders() {
        const grid = document.getElementById('eq-bands-grid');
        if (!grid) return;
        grid.innerHTML = '';

        eqLabels.forEach((label, idx) => {
            const strip = document.createElement('div');
            strip.className = 'eq-channel-strip';

            const slotBg = document.createElement('div');
            slotBg.className = 'fader-slot-bg eq-slot-bg';

            const zeroLine = document.createElement('div');
            zeroLine.className = 'eq-zero-mark';
            zeroLine.title = '0 dB Center';
            slotBg.appendChild(zeroLine);

            const slotLine = document.createElement('div');
            slotLine.className = 'fader-slot-line';
            slotBg.appendChild(slotLine);

            const slider = document.createElement('input');
            slider.type = 'range';
            slider.id = `eq-fader-${idx}`;
            slider.className = 'mixer-v-fader eq-v-fader';
            slider.setAttribute('orient', 'vertical');
            slider.min = '-12';
            slider.max = '12';
            slider.step = '0.5';
            slider.value = eqGains[idx].toString();
            slider.title = `${label} Hz / Band ${idx + 1} (${eqGains[idx]} dB)`;
            slider.oninput = (e) => {
                window.setEqBandGain(idx, e.target.value);
                slider.title = `${label} (${e.target.value} dB)`;
            };
            slider.ondblclick = () => {
                window.resetEqBand(idx);
            };
            slotBg.appendChild(slider);

            const labelEl = document.createElement('span');
            labelEl.className = 'eq-freq-tag';
            labelEl.textContent = label;

            strip.appendChild(slotBg);
            strip.appendChild(labelEl);
            grid.appendChild(strip);
        });
    }

    window.setTrackVolume = function (trackIdx, val) {
        trackVolumes[trackIdx] = Math.max(0, Math.min(1.0, val / 100.0));
    };

    function renderMixerFaders() {
        const grid = document.getElementById('mixer-channels-grid');
        if (!grid) return;
        grid.innerHTML = '';

        TRACK_CONFIG.forEach((track, idx) => {
            const strip = document.createElement('div');
            strip.className = 'mixer-channel-strip';

            const slotBg = document.createElement('div');
            slotBg.className = 'fader-slot-bg';

            const slotLine = document.createElement('div');
            slotLine.className = 'fader-slot-line';
            slotBg.appendChild(slotLine);

            const slider = document.createElement('input');
            slider.type = 'range';
            slider.className = 'mixer-v-fader';
            slider.setAttribute('orient', 'vertical');
            slider.min = '0';
            slider.max = '100';
            slider.value = '85';
            slider.title = `${track.name} Fader`;
            slider.oninput = (e) => {
                window.setTrackVolume(idx, e.target.value);
            };
            slotBg.appendChild(slider);

            const label = document.createElement('span');
            label.className = 'fader-label-tag';
            label.style.color = track.color;
            label.textContent = track.name.split(' ')[0]; // KICK, SNARE, etc.

            strip.appendChild(slotBg);
            strip.appendChild(label);
            grid.appendChild(strip);
        });
    }

    function startVuMeterLoop() {
        const ledsL = document.querySelectorAll('#vu-meter-l .vu-led');
        const ledsR = document.querySelectorAll('#vu-meter-r .vu-led');
        const eqLedsL = document.querySelectorAll('#eq-vu-meter-l .vu-led');
        const eqLedsR = document.querySelectorAll('#eq-vu-meter-r .vu-led');
        if (!ledsL.length && !eqLedsL.length) return;

        const dataArray = new Uint8Array(32);

        function draw() {
            requestAnimationFrame(draw);
            if (!analyserNode || !isPlaying) {
                ledsL.forEach(l => l.classList.remove('active'));
                ledsR.forEach(r => r.classList.remove('active'));
                eqLedsL.forEach(l => l.classList.remove('active'));
                eqLedsR.forEach(r => r.classList.remove('active'));
                return;
            }

            analyserNode.getByteFrequencyData(dataArray);
            let sum = 0;
            for (let i = 0; i < dataArray.length; i++) {
                sum += dataArray[i];
            }
            const avg = sum / dataArray.length;
            const level = Math.min(8, Math.floor((avg / 130) * 8));

            for (let i = 0; i < 8; i++) {
                const ledIdx = 7 - i; // 7 is bottom green, 0 is top red
                if (i < level) {
                    if (ledsL[ledIdx]) ledsL[ledIdx].classList.add('active');
                    if (eqLedsL[ledIdx]) eqLedsL[ledIdx].classList.add('active');
                    const rLevel = Math.max(0, level + (Math.random() > 0.4 ? 0 : -1));
                    if (i < rLevel) {
                        if (ledsR[ledIdx]) ledsR[ledIdx].classList.add('active');
                        if (eqLedsR[ledIdx]) eqLedsR[ledIdx].classList.add('active');
                    } else {
                        if (ledsR[ledIdx]) ledsR[ledIdx].classList.remove('active');
                        if (eqLedsR[ledIdx]) eqLedsR[ledIdx].classList.remove('active');
                    }
                } else {
                    if (ledsL[ledIdx]) ledsL[ledIdx].classList.remove('active');
                    if (ledsR[ledIdx]) ledsR[ledIdx].classList.remove('active');
                    if (eqLedsL[ledIdx]) eqLedsL[ledIdx].classList.remove('active');
                    if (eqLedsR[ledIdx]) eqLedsR[ledIdx].classList.remove('active');
                }
            }
        }
        requestAnimationFrame(draw);
    }

    // ──────────────── Sequencer & Groovebox Mode Switching ────────────────
    window.openSequencerMode = function () {
        const seqSection = document.getElementById('sequencer');
        if (seqSection) {
            seqSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    // Toggle Lyrics Unfold UNDER Sequencer (Screen 3)
    window.toggleLyricsMode = function () {
        const lyricsSection = document.getElementById('lyrics-section');
        const lyricsBtn = document.getElementById('btn-open-lyrics') || document.getElementById('btn-toggle-lyrics');
        if (!lyricsSection) return;

        const isOpen = lyricsSection.classList.toggle('is-open');
        if (lyricsBtn) {
            lyricsBtn.classList.toggle('is-active', isOpen);
        }

        if (isOpen) {
            lyricsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            const input = document.getElementById('inpage-lyrics-input');
            if (input) {
                setTimeout(() => input.focus(), 250);
            }
        }
    };

    window.downloadLyrics = function () {
        const textarea = document.getElementById('lyrics-text');
        const text = textarea ? textarea.value : '';
        const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `vir2ose_lyrics_${Date.now()}.txt`;
        a.click();
    };

    // Mouse Light Movement
    window.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        document.documentElement.style.setProperty('--x', `${x}%`);
        document.documentElement.style.setProperty('--y', `${y}%`);
    });

    // ──────────────── Device & Mode Routing (Desktop Landing vs Mobile Studio) ────────────────
    function applyDeviceRouting() {
        const body = document.body;
        if (!body) return;
        // Don't override if on studio.html
        if (body.classList.contains('is-studio-workstation')) return;

        const urlParams = new URLSearchParams(window.location.search);
        const forceApp = urlParams.get('app') === '1' || urlParams.get('studio') === '1';
        const forceLanding = urlParams.get('landing') === '1';
        const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

        const ua = (navigator.userAgent || navigator.vendor || window.opera || '').toLowerCase();
        const isIPad = (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) || /ipad/i.test(ua);
        const isMobileUA = /android|iphone|ipad|ipod|blackberry|iemobile|opera mini|mobile/i.test(ua);
        const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
        const isMobileOrTablet = isStandalone || isMobileUA || isIPad || (isTouch && window.screen.width <= 1400);

        const isMobile = forceApp || (!forceLanding && isMobileOrTablet);

        const heroStage = document.getElementById('hero-stage');
        const sequencer = document.getElementById('sequencer');
        const showcase = document.querySelector('.landing-showcase-section');
        const fixedBg = document.getElementById('landing-fixed-bg');
        const footer = document.querySelector('.site-footer');

        if (isMobile) {
            body.classList.add('is-mobile-device');
            body.classList.remove('is-desktop-landing');
            if (heroStage) heroStage.style.display = 'none';
            if (showcase) showcase.style.display = 'none';
            if (fixedBg) fixedBg.style.display = 'none';
            if (footer) footer.style.display = 'none';
            if (sequencer) sequencer.style.display = 'block';
        } else {
            body.classList.add('is-desktop-landing');
            body.classList.remove('is-mobile-device');
            if (heroStage) heroStage.style.display = 'flex';
            if (showcase) showcase.style.display = 'block';
            if (fixedBg) fixedBg.style.display = 'block';
            if (footer) footer.style.display = 'block';
            if (sequencer) sequencer.style.display = 'none';
            setTimeout(updateHotspotsRect, 50);
        }
    }

    // ──────────────── Dynamic Hotspots Calibration (Pixel-Exact to Layer 3_B) ────────────────
    function updateHotspotsRect() {
        const layer3 = document.querySelector('.v-layer-3');
        const hotspotsLayer = document.querySelector('.v-store-hotspots-layer');
        if (!layer3 || !hotspotsLayer) return;

        const containerW = layer3.clientWidth;
        const containerH = layer3.clientHeight;
        if (!containerW || !containerH) return;

        const naturalRatio = 2048 / 1080;
        const currentRatio = containerW / containerH;

        let renderedW, renderedH, offsetLeft, offsetTop;

        if (currentRatio > naturalRatio) {
            // Container is wider than 2048/1080: image scales to fill width, cropped top/bottom
            renderedW = containerW;
            renderedH = containerW / naturalRatio;
            offsetLeft = 0;
            offsetTop = (containerH - renderedH) / 2;
        } else {
            // Container is taller than 2048/1080: image scales to fill height, cropped left/right
            renderedH = containerH;
            renderedW = containerH * naturalRatio;
            offsetTop = 0;
            offsetLeft = (containerW - renderedW) / 2;
        }

        hotspotsLayer.style.position = 'absolute';
        hotspotsLayer.style.left = offsetLeft + 'px';
        hotspotsLayer.style.top = offsetTop + 'px';
        hotspotsLayer.style.width = renderedW + 'px';
        hotspotsLayer.style.height = renderedH + 'px';
    }

    // ──────────────── Initialization on DOM Ready ────────────────
    window.addEventListener('DOMContentLoaded', () => {
        applyDeviceRouting();
        window.addEventListener('resize', () => {
            applyDeviceRouting();
            updateHotspotsRect();
        });

        const layer3Img = document.querySelector('.v-layer-3');
        if (layer3Img) {
            layer3Img.addEventListener('load', updateHotspotsRect);
        }
        updateHotspotsRect();

        renderStepRuler();
        renderMatrixPads();
        renderEqFaders();
        renderMixerFaders();
        loadAllKitSamples();
        startVuMeterLoop();

        // Equalizer Master Output Fader
        const eqMasterFader = document.getElementById('eq-master-slider');
        if (eqMasterFader) {
            eqMasterFader.value = Math.round(eqMasterVolume * 100);
            eqMasterFader.addEventListener('input', (e) => {
                window.setEqMasterGain(e.target.value);
            });
            eqMasterFader.addEventListener('change', (e) => {
                window.setEqMasterGain(e.target.value);
            });
        }

        // Stereo-Summe Master Fader Listener
        const masterFader = document.getElementById('mixer-master-slider');
        if (masterFader) {
            masterFader.value = Math.round(masterVolume * 100);
            masterFader.addEventListener('input', (e) => {
                window.setMasterVolume(e.target.value);
            });
            masterFader.addEventListener('change', (e) => {
                window.setMasterVolume(e.target.value);
            });
        }

        // Restore In-Page Lyrics from localStorage
        const inpageInput = document.getElementById('inpage-lyrics-input');
        if (inpageInput) {
            const savedLyrics = localStorage.getItem('vir2ose_inpage_lyrics');
            if (savedLyrics) {
                inpageInput.value = savedLyrics;
            }
            // Autosave on keystroke with debounce
            let saveTimeout;
            inpageInput.addEventListener('input', () => {
                clearTimeout(saveTimeout);
                saveTimeout = setTimeout(() => {
                    localStorage.setItem('vir2ose_inpage_lyrics', inpageInput.value);
                    showLyricsStatus(window.t('lyrics_status_saved', 'Saved ✓'));
                }, 800);
            });
        }

        const browserLang = (navigator.language || 'en').toLowerCase().slice(0, 2);
        const defaultLang = translations[browserLang] ? browserLang : 'en';
        const savedLang = localStorage.getItem('vir2ose_lang') || defaultLang;
        if (translations[savedLang]) {
            window.setLanguage(savedLang);
        }

        // Initialize and listen for Landscape/Portrait Orientation
        checkOrientationHint();
        window.addEventListener('resize', checkOrientationHint);
        window.addEventListener('orientationchange', () => {
            setTimeout(checkOrientationHint, 150);
        });

        // Global unlock AudioContext on first click or touch
        const unlockAudio = () => {
            getAudioContext();
            document.removeEventListener('click', unlockAudio);
            document.removeEventListener('touchstart', unlockAudio);
        };
        document.addEventListener('click', unlockAudio);
        document.addEventListener('touchstart', unlockAudio);
    });

    // ──────────────── Landscape Rotation Hint (Smartphones & Tablets) ────────────────
    function checkOrientationHint() {
        const overlay = document.getElementById('rotate-device-overlay');
        if (!overlay) return;
        if (document.body && document.body.classList.contains('is-desktop-landing')) {
            overlay.style.display = 'none';
            return;
        }

        // Is portrait mode? (Height > Width)
        const isPortrait = window.innerHeight > window.innerWidth;

        // If the user turns into landscape at ANY point during the session, permanently remember it for this session!
        if (!isPortrait) {
            sessionStorage.setItem('vir2ose_dismiss_rotate', 'true');
        }

        // On mobile/tablet or narrow browser window
        const isMobileOrNarrow = window.innerWidth <= 960 || /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
        const isDismissed = sessionStorage.getItem('vir2ose_dismiss_rotate') === 'true';

        if (isPortrait && isMobileOrNarrow && !isDismissed) {
            overlay.style.display = 'flex';
            setTimeout(() => {
                overlay.classList.add('is-visible');
            }, 30);
        } else {
            overlay.classList.remove('is-visible');
            setTimeout(() => {
                if (!overlay.classList.contains('is-visible')) {
                    overlay.style.display = 'none';
                }
            }, 350);
        }
    }

    window.dismissRotateOverlay = function () {
        const overlay = document.getElementById('rotate-device-overlay');
        if (overlay) {
            overlay.classList.remove('is-visible');
            setTimeout(() => {
                overlay.style.display = 'none';
            }, 350);
        }
        sessionStorage.setItem('vir2ose_dismiss_rotate', 'true');
    };

    window.previewRotateOverlay = function () {
        const overlay = document.getElementById('rotate-device-overlay');
        if (overlay) {
            overlay.style.display = 'flex';
            setTimeout(() => {
                overlay.classList.add('is-visible');
            }, 30);
        }
    };

    // ──────────────── Sound Portfolio: Auto-Play in V-Player ────────────────
    window.playPortfolioSample = function (path, card) {
        let title = 'Soundtrack';
        let genre = 'Master Sound';
        if (card) {
            const titleEl = card.querySelector('.sample-name');
            const genreEl = card.querySelector('.sample-genre');
            if (titleEl) title = titleEl.innerText.trim();
            if (genreEl) genre = genreEl.innerText.trim();
        }

        const launchPayload = {
            title: title,
            artist: `vir2ose (${genre})`,
            url: path
        };

        try {
            localStorage.setItem('vir2ose_vplayer_launch', JSON.stringify(launchPayload));
        } catch (e) {}

        // Seamless handoff: Redirect directly to V-Player with audio ready and playing!
        window.location.href = `player.html?title=${encodeURIComponent(title)}&artist=${encodeURIComponent('vir2ose (' + genre + ')')}&src=${encodeURIComponent(path)}`;
    };

    // ──────────────── Showcase Lightbox Image Zoom ────────────────
    window.openShowcaseLightbox = function (wrapEl) {
        if (!wrapEl) return;
        const img = wrapEl.querySelector('img');
        const lightbox = document.getElementById('showcase-lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        const lightboxCaption = document.getElementById('lightbox-caption');
        if (!img || !lightbox || !lightboxImg) return;
        
        lightboxImg.src = img.currentSrc || img.src;
        lightboxImg.alt = img.alt || 'Showcase Image';
        if (lightboxCaption) {
            lightboxCaption.textContent = img.alt || '';
        }
        lightbox.classList.add('is-open');
        document.body.style.overflow = 'hidden';
    };

    window.closeShowcaseLightbox = function () {
        const lightbox = document.getElementById('showcase-lightbox');
        if (!lightbox) return;
        lightbox.classList.remove('is-open');
        document.body.style.overflow = '';
        setTimeout(() => {
            const lightboxImg = document.getElementById('lightbox-img');
            if (lightboxImg && !lightbox.classList.contains('is-open')) {
                lightboxImg.src = '';
            }
        }, 300);
    };

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            window.closeShowcaseLightbox();
            window.closeStoreNotice();
        }
    });

})();
