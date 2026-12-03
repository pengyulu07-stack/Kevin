# Cover actions and player window comparison — 3 December evening

Actual materials: Navidrome original commits bdea9ed6a1 (full issue explanation and displayed AlbumGridView.jsx diff) and fe1c87c190eff85271b16525327599adb204d356 (full explanation and theme diff); Spotify Community original Miniplayer introduction sections Supported Content through Availability and selected user counterexamples; original downloaded Spotify layouts image actually viewed. Apple large-artwork screenshot actually viewed; Apple help access failed for root, so its body is not described as root-read. Agent observations interrupted before a full ledger were not promoted to completed evidence. No live Spotify/Navidrome application operation was performed.

Navidrome's observed keyboard fix pairs focus-within with hover, while its pointer fix disables interception by the transparent action bar. They solve different problems. A second original change clips the shared image/action container rather than the image alone, including its always-visible mobile bar. AILLEURS uses sibling read/play buttons, an absolute overlay, opacity plus pointer-events and focus-within; mobile keeps the action visible. The image size and row dimensions are unchanged by hover. The source does not prescribe green, a circular icon or a universal cover size.

Spotify's original layouts image contrasts an artwork square, an audio bar and a video rectangle. The article describes independent miniature and main windows, and title/artist/artwork routes back to the main app. Comments identify missing progress and resize-triggered scrollbars as counterexamples, not controlled usability evidence. Apple’s large screenshot places metadata and transport at the image’s lower edge and secondary functions near the upper edge. That screenshot alone does not prove gesture behavior or licensing rights for reuse.

Compared options: (1) whole-widget CSS scale, rejected because target/native controls shrink; (2) a separate new iframe/window, rejected because media state would restart; (3) changing the same connected dock's layout and width, chosen for the first functional trial. Docked retains full browsing context; Compact suppresses supplementary track/candidate lists only while already playing or paused; Expanded restores reading/list choices. Errors and candidate selection remain visible. Move and Resize are pointer and keyboard actions with viewport clamping. Mobile remains bounded, with YouTube native viewport >=200x200; it never becomes an audio-only pill. This is a first functional implementation, not an accepted artwork-driven player art direction or a complete implementation of arbitrary height resizing.

Testing evidence: research/product/20261203-evening/controls-local.json. Native provider acceptance is separately recorded; a UI test that routes an audio failure is not a real playback success. No protected reference image is licensed for product use. Source images stay local-only.

URLs:
- https://github.com/navidrome/navidrome/commit/bdea9ed6a1
- https://github.com/navidrome/navidrome/commit/fe1c87c190eff85271b16525327599adb204d356
- https://community.spotify.com/forum/en/discussion/5956132/introducing-the-spotify-miniplayer-to-spotify-desktop
- https://support.apple.com/en-us/guide/music/mus71d7dcfce/mac (root body unavailable)
- https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/play (actual promise/exceptions/usage and example read)
- https://developers.google.com/youtube/iframe_api_reference#Requirements (actual requirements and selected state/error sections read)
