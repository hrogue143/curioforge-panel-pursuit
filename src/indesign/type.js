// InDesign's Type & Tables and Styles panel bodies for the Marsh Studies document.
const ID_TYPE_PANELS = (() => {
  // Native control silhouettes are sourced from Adobe Help's InDesign desktop icon catalog.
  // https://helpx.adobe.com/etc/clientlibs/helpx-icons/icons/css/icons.css
  const nativeInk = {
    "leading": "<path d=\"M19.22,8.24h-2.06L13.73.18c-.02-.05-.06-.1-.11-.13C13.57.02,13.52,0,13.46,0h-.77c-.06,0-.11.02-.16.05-.05.03-.09.08-.11.13l-3.49,8.06h-2.06c-.08,0-.15.03-.21.09-.06.06-.09.13-.09.21v.59c0,.08.03.15.09.21.06.06.13.09.21.09h12.35c.08,0,.15-.03.21-.09.06-.06.09-.13.09-.21v-.59c0-.08-.03-.15-.09-.21-.06-.06-.13-.09-.21-.09ZM13.04.92l1.58,3.79h-3.14l1.56-3.79ZM10.1,8.24l.96-2.35h3.94l.98,2.35h-5.88Z\" fill-rule=\"evenodd\"/><path d=\"M19.22,18.82h-2.06l-3.43-8.06c-.02-.05-.06-.1-.11-.13-.05-.03-.1-.05-.16-.05h-.77c-.06,0-.11.02-.16.05-.05.03-.09.08-.11.13l-3.49,8.06h-2.06c-.08,0-.15.03-.21.09-.06.06-.09.13-.09.21v.59c0,.08.03.15.09.21.06.06.13.09.21.09h12.35c.08,0,.15-.03.21-.09s.09-.13.09-.21v-.59c0-.08-.03-.15-.09-.21s-.13-.09-.21-.09ZM13.04,11.51l1.58,3.79h-3.14l1.56-3.79ZM10.1,18.82l.96-2.35h3.94l.98,2.35h-5.88Z\" fill-rule=\"evenodd\"/><path d=\"M6.48,16.47h-2.26v-4.71h2.23c.06,0,.12-.02.16-.05.05-.03.09-.08.11-.13s.03-.11.02-.17c-.01-.06-.04-.11-.08-.15l-3.03-3.03-3.03,3.03s-.07.09-.08.15c-.01.06,0,.12.02.17.02.05.06.1.11.13.05.03.11.05.16.05h2.23v4.71H.78c-.06,0-.11.02-.16.05-.05.03-.08.07-.11.12-.02.05-.03.11-.03.16,0,.06.03.11.07.15l3.08,3.05,3.07-3.05s.06-.1.07-.15c0-.06,0-.11-.03-.16-.02-.05-.06-.09-.11-.12-.05-.03-.1-.05-.16-.05Z\" fill-rule=\"evenodd\"/>",
    "kerning": "<path d=\"M19.56,16.49h-5.59v-2.06c0-.06-.02-.12-.05-.16-.03-.05-.08-.09-.13-.11-.05-.02-.11-.03-.17-.02-.06.01-.11.04-.15.08l-3.03,2.85,3.03,2.83s.09.07.15.08c.06.01.12,0,.17-.02.05-.02.1-.06.13-.11.03-.05.05-.11.05-.16v-2.03h5.59c.08,0,.15-.03.21-.09.06-.06.09-.13.09-.21v-.58c0-.08-.03-.15-.09-.21s-.13-.09-.21-.09Z\" fill-rule=\"evenodd\"/><path d=\"M16.84,8.25l-1.97-4.23-1.86,4.23h3.84ZM12.66,9.25s-.52,1.81-.66,2.23c-.13.5-.06,1.02.2,1.46l-2.2.02S14.05,2.37,14.07,2.37h2.14l3.79,10.59-2.51-.04c.19-.23.31-.5.35-.79.04-.29,0-.59-.12-.86-.26-.69-.67-2.03-.67-2.03h-4.39ZM4.42,10.62s2.35-5.78,2.58-6.28c.24-.5-.06-1.94-.06-1.94l2.02.02s-2.65,6.38-3.31,7.85c-1.01,2.25-.86,2.69-.86,2.69l-1.06-.02L0,2.37h2.43c-.26.33-.41.72-.45,1.12.03.53,2.44,7.12,2.44,7.12Z\" fill-rule=\"evenodd\"/><path d=\"M12.06.02l-6.47,15.29h1.18L13.24.02h-1.18Z\" fill-rule=\"evenodd\"/>",
    "tracking": "<path d=\"M15.03,7.23l-1.47-3.33-1.34,3.33h2.81ZM0,.84v11.67c0,.07.03.14.08.2.05.05.12.08.2.08h19.44c.07,0,.14-.03.2-.08s.08-.12.08-.2V.84c0-.07-.03-.14-.08-.2-.05-.05-.12-.08-.2-.08H.28c-.07,0-.14.03-.2.08-.05.05-.08.12-.08.2ZM11.88,8.34s-.32,1.36-.47,1.79c-.07.26-.08.53-.04.79.04.26.13.52.27.75h-2.62S12.72,1.67,12.74,1.67h2.32l3.83,10h-3.33c.2-.23.33-.52.37-.83.04-.31,0-.62-.13-.9-.28-.72-.52-1.61-.52-1.61h-3.4ZM6.48,9.01s1.99-4.75,2.24-5.28-.07-2.03-.07-2.03l2.46-.03-4.33,10h-1.41L1.11,1.67l3.34.03c-.28.33-.45.74-.48,1.17.04.56,2.52,6.14,2.52,6.14Z\" fill-rule=\"evenodd\"/><path d=\"M0,16.67l2.86,2.67s.09.07.14.08c.05.01.11,0,.16-.02s.09-.06.12-.1c.03-.05.05-.1.05-.15v-1.92h13.33v1.94c0,.05.02.1.04.15.03.04.07.08.12.1.05.02.1.03.15.02.05,0,.1-.03.14-.06l2.88-2.7-2.88-2.69s-.09-.06-.14-.06c-.05,0-.11,0-.15.02-.05.02-.09.06-.12.1-.03.04-.04.1-.04.15v1.92H3.33v-1.94c0-.06-.02-.11-.05-.15-.03-.05-.07-.08-.12-.1-.05-.02-.11-.03-.16-.02-.05.01-.1.04-.14.08l-2.86,2.69Z\" fill-rule=\"evenodd\"/>",
    "horizontal-scale": "<path d=\"M0,17.06l3.03,2.83s.09.07.15.08c.06.01.12,0,.17-.02s.1-.06.13-.11c.03-.05.05-.11.05-.16v-2.03h12.94v2.05c0,.06.02.11.05.16.03.05.07.08.12.11.05.02.11.03.16.03.06,0,.11-.03.15-.07l3.05-2.86-3.05-2.84s-.1-.06-.15-.07c-.06,0-.11,0-.16.03-.05.02-.09.06-.12.11-.03.05-.05.1-.05.16v2.03H3.53v-2.05c0-.06-.02-.12-.05-.16-.03-.05-.08-.09-.13-.11-.05-.02-.11-.03-.17-.02-.06.01-.11.04-.15.08l-3.03,2.85Z\" fill-rule=\"evenodd\"/><path d=\"M2.94,0c-.16,0-.31.06-.42.17-.11.11-.17.26-.17.42v3.53c0,.16.06.31.17.42.11.11.26.17.42.17h1.18c.16,0,.31-.06.42-.17.11-.11.17-.26.17-.42v-1.76h3.53v9.41h-1.76c-.16,0-.31.06-.42.17-.11.11-.17.26-.17.42v1.18c0,.16.06.31.17.42.11.11.26.17.42.17h7.06c.16,0,.31-.06.42-.17.11-.11.17-.26.17-.42v-1.18c0-.16-.06-.31-.17-.42-.11-.11-.26-.17-.42-.17h-1.76V2.36h3.53v1.76c0,.16.06.31.17.42.11.11.26.17.42.17h1.18c.16,0,.31-.06.42-.17.11-.11.17-.26.17-.42V.59c0-.16-.06-.31-.17-.42-.11-.11-.26-.17-.42-.17H2.94Z\" fill-rule=\"evenodd\"/>",
    "vertical-scale": "<path d=\"M2.77,17.78l2.67-2.86s.07-.09.08-.14c.01-.05,0-.11-.02-.16-.02-.05-.06-.09-.1-.12-.05-.03-.1-.05-.15-.05h-1.92V5.55h1.94c.05,0,.1-.02.15-.04.04-.03.08-.07.1-.12.02-.05.03-.1.02-.15,0-.05-.03-.1-.06-.14l-2.71-2.88L.08,5.1s-.06.09-.06.14c0,.05,0,.11.02.15.02.05.06.09.1.12.04.03.1.04.15.04h1.92v8.89H.28c-.06,0-.11.02-.15.05-.05.03-.08.07-.1.12-.02.05-.03.11-.02.16.01.05.04.1.08.14l2.69,2.86Z\" fill-rule=\"evenodd\"/><path d=\"M7.22,2.22c-.15,0-.29.06-.39.16-.1.1-.16.25-.16.39v3.33c0,.15.06.29.16.39.1.1.25.16.39.16h1.11c.15,0,.29-.06.39-.16.1-.1.16-.25.16-.39v-1.67h3.33v11.12h-1.67c-.15,0-.29.06-.39.16-.1.1-.16.25-.16.39v1.11c0,.15.06.29.16.39.1.1.25.16.39.16h5.56c.15,0,.29-.06.39-.16.1-.1.16-.25.16-.39v-1.11c0-.15-.06-.29-.16-.39-.1-.1-.25-.16-.39-.16h-1.67V4.44h3.33v1.67c0,.15.06.29.16.39.1.1.25.16.39.16h1.11c.15,0,.29-.06.39-.16.1-.1.16-.25.16-.39v-3.33c0-.15-.06-.29-.16-.39-.1-.1-.25-.16-.39-.16H7.22Z\" fill-rule=\"evenodd\"/>",
    "baseline-shift": "<path d=\"M11.67,14H.33c-.18,0-.33.15-.33.33v.67c0,.18.15.33.33.33h11.33c.18,0,.33-.15.33-.33v-.67c0-.18-.15-.33-.33-.33Z\"/><path d=\"M19.67,8.67h-7.33c-.18,0-.33.15-.33.33v.67c0,.18.15.33.33.33h7.33c.18,0,.33-.15.33-.33v-.67c0-.18-.15-.33-.33-.33Z\"/><path d=\"M13.7,15.33h2.3v3.67c0,.09.04.17.1.24s.15.1.24.1h.67c.09,0,.17-.04.24-.1s.1-.15.1-.24v-3.67h2.32c.06,0,.13-.02.18-.05.05-.03.1-.08.12-.14.03-.06.04-.12.03-.18,0-.06-.03-.12-.07-.17l-3.25-3.45-3.22,3.45s-.07.11-.07.17c0,.06,0,.13.03.18.03.06.07.11.12.14.05.03.12.05.18.05Z\" fill-rule=\"evenodd\"/><path d=\"M10.51,12.67h.99c.06,0,.11-.01.16-.04.05-.03.09-.06.12-.11.03-.05.05-.1.05-.15,0-.06,0-.11-.03-.16L7,.93c-.03-.08-.09-.14-.16-.19-.07-.05-.15-.07-.23-.07h-1.12c-.08,0-.17.02-.24.07-.07.05-.12.11-.16.19L.2,12.2c-.02.05-.03.11-.03.16,0,.06.02.11.05.15.03.05.07.08.12.11.05.03.1.04.16.04h.98c.07,0,.13-.02.19-.06.06-.04.1-.09.12-.15l1.53-3.79h5.33l1.53,3.8c.03.06.07.11.12.15.05.04.12.06.18.06ZM6,2l2.22,5.33H3.81l2.19-5.33Z\" fill-rule=\"evenodd\"/><path d=\"M15.93,7.33c.9,0,1.79-.17,2.62-.51.04-.01.07-.04.09-.07.02-.03.03-.07.03-.11-.03-.22-.04-.44-.04-.66v-2.69c0-1.58-.94-2.49-2.57-2.49-.65,0-1.3.11-1.91.34-.03.01-.06.04-.08.06-.02.03-.03.06-.03.09v.92c0,.13.13.18.26.09.44-.29.97-.43,1.49-.4,1.45,0,1.52.95,1.52,1.13v.31l-.16-.02c-.12-.01-.43-.02-.83-.02-1.83,0-2.93.73-2.93,1.97s.95,2.04,2.53,2.04ZM16.42,4.35c.26,0,.51.01.77.04l.16.03v1.7l-.13.05c-.33.12-.67.18-1.02.17-1.34,0-1.57-.52-1.57-1s.38-1,1.79-1h0Z\" fill-rule=\"evenodd\"/>",
    "text-skew": "<path d=\"M3.34,0c-.21.01-.41.09-.58.22-.17.13-.3.3-.37.5L.96,5c-.04.08-.05.16-.05.25,0,.09.03.17.08.24.05.07.11.13.19.17.08.04.16.06.25.05h1.43c.21-.01.41-.09.58-.22.17-.13.3-.3.37-.5l.71-2.14h4.29l-4.76,14.28H1.9c-.21.01-.41.09-.58.22-.17.13-.3.3-.37.5l-.48,1.43c-.04.08-.05.16-.05.25,0,.09.03.17.08.24.05.07.11.13.19.17.08.04.16.06.25.05h7.14c.21-.01.41-.09.58-.22.17-.13.3-.3.37-.5l.48-1.43c.04-.08.05-.16.05-.25,0-.09-.03-.17-.08-.24-.05-.07-.11-.13-.19-.17-.08-.04-.16-.06-.25-.05h-2.14L11.67,2.86h4.29l-.71,2.14c-.04.08-.05.16-.05.25,0,.09.03.17.08.24.05.07.11.13.19.17.08.04.16.06.25.05h1.43c.21-.01.41-.09.58-.22.17-.13.3-.3.37-.5l1.43-4.29c.04-.08.05-.16.05-.25,0-.09-.03-.17-.08-.24-.05-.07-.11-.13-.19-.17-.08-.04-.16-.06-.25-.05H3.33h0Z\" fill-rule=\"evenodd\"/>",
    "left-align-text": "<rect y=\"1.33\" width=\"16\" height=\"1.33\" rx=\".33\" ry=\".33\"/><rect y=\"5.33\" width=\"20\" height=\"1.33\" rx=\".33\" ry=\".33\"/><rect y=\"13.33\" width=\"20\" height=\"1.33\" rx=\".33\" ry=\".33\"/><rect y=\"9.33\" width=\"16\" height=\"1.33\" rx=\".33\" ry=\".33\"/><rect y=\"17.33\" width=\"16\" height=\"1.33\" rx=\".33\" ry=\".33\"/>",
    "center-align": "<path d=\"M17.19,1.88H2.81c-.17,0-.31.14-.31.31v.62c0,.17.14.31.31.31h14.38c.17,0,.31-.14.31-.31v-.62c0-.17-.14-.31-.31-.31Z\"/><path d=\"M19.69,5.62H.31c-.17,0-.31.14-.31.31v.62c0,.17.14.31.31.31h19.38c.17,0,.31-.14.31-.31v-.62c0-.17-.14-.31-.31-.31Z\"/><path d=\"M17.19,9.38H2.81c-.17,0-.31.14-.31.31v.62c0,.17.14.31.31.31h14.38c.17,0,.31-.14.31-.31v-.62c0-.17-.14-.31-.31-.31Z\"/><path d=\"M17.19,16.88H2.81c-.17,0-.31.14-.31.31v.62c0,.17.14.31.31.31h14.38c.17,0,.31-.14.31-.31v-.62c0-.17-.14-.31-.31-.31Z\"/><path d=\"M19.69,13.12H.31c-.17,0-.31.14-.31.31v.62c0,.17.14.31.31.31h19.38c.17,0,.31-.14.31-.31v-.62c0-.17-.14-.31-.31-.31Z\"/>",
    "right-align": "<path d=\"M19.67,1.33H4.33c-.18,0-.33.15-.33.33v.67c0,.18.15.33.33.33h15.33c.18,0,.33-.15.33-.33v-.67c0-.18-.15-.33-.33-.33Z\"/><path d=\"M19.67,5.33H.33c-.18,0-.33.15-.33.33v.67c0,.18.15.33.33.33h19.33c.18,0,.33-.15.33-.33v-.67c0-.18-.15-.33-.33-.33Z\"/><path d=\"M19.67,13.33H.33c-.18,0-.33.15-.33.33v.67c0,.18.15.33.33.33h19.33c.18,0,.33-.15.33-.33v-.67c0-.18-.15-.33-.33-.33Z\"/><path d=\"M19.67,9.33H4.33c-.18,0-.33.15-.33.33v.67c0,.18.15.33.33.33h15.33c.18,0,.33-.15.33-.33v-.67c0-.18-.15-.33-.33-.33Z\"/><path d=\"M19.67,17.33H4.33c-.18,0-.33.15-.33.33v.67c0,.18.15.33.33.33h15.33c.18,0,.33-.15.33-.33v-.67c0-.18-.15-.33-.33-.33Z\"/>",
    "text-justify-all": "<path d=\"M19.64.71H.36c-.2,0-.36.16-.36.36v.71c0,.2.16.36.36.36h19.29c.2,0,.36-.16.36-.36v-.71c0-.2-.16-.36-.36-.36Z\"/><path d=\"M19.64,5H.36c-.2,0-.36.16-.36.36v.71c0,.2.16.36.36.36h19.29c.2,0,.36-.16.36-.36v-.71c0-.2-.16-.36-.36-.36Z\"/><path d=\"M19.64,13.57H.36c-.2,0-.36.16-.36.36v.71c0,.2.16.36.36.36h19.29c.2,0,.36-.16.36-.36v-.71c0-.2-.16-.36-.36-.36Z\"/><path d=\"M19.64,9.29H.36c-.2,0-.36.16-.36.36v.71c0,.2.16.36.36.36h19.29c.2,0,.36-.16.36-.36v-.71c0-.2-.16-.36-.36-.36Z\"/><path d=\"M19.64,17.86H.36c-.2,0-.36.16-.36.36v.71c0,.2.16.36.36.36h19.29c.2,0,.36-.16.36-.36v-.71c0-.2-.16-.36-.36-.36Z\"/>",
    "space-before": "<path d=\"M17.19,10h-8.12c-.17,0-.31.14-.31.31v.62c0,.17.14.31.31.31h8.12c.17,0,.31-.14.31-.31v-.62c0-.17-.14-.31-.31-.31Z\"/><path d=\"M19.69,13.75h-10.62c-.17,0-.31.14-.31.31v.62c0,.17.14.31.31.31h10.62c.17,0,.31-.14.31-.31v-.62c0-.17-.14-.31-.31-.31Z\"/><path d=\"M17.19,17.5h-8.12c-.17,0-.31.14-.31.31v.62c0,.17.14.31.31.31h8.12c.17,0,.31-.14.31-.31v-.62c0-.17-.14-.31-.31-.31Z\"/><path d=\"M4.26,1.35s-.1-.06-.16-.07c-.06,0-.12,0-.17.03-.05.03-.1.07-.13.12-.03.05-.05.11-.05.17v2.16H.31c-.08,0-.16.03-.22.09-.06.06-.09.14-.09.22v.62c0,.08.03.16.09.22.06.06.14.09.22.09h3.44v2.18c0,.06.02.12.05.17.03.05.08.09.13.12.05.03.11.03.17.03.06,0,.11-.03.16-.07l3.24-3.04-3.24-3.02Z\" fill-rule=\"evenodd\"/><path d=\"M8.75,1.56v5.62c0,.08.03.16.09.22.06.06.14.09.22.09h10.62c.08,0,.16-.03.22-.09.06-.06.09-.14.09-.22V1.56c0-.08-.03-.16-.09-.22-.06-.06-.14-.09-.22-.09h-10.62c-.08,0-.16.03-.22.09-.06.06-.09.14-.09.22ZM18.75,6.25h-8.75v-3.75h8.75v3.75Z\" fill-rule=\"evenodd\"/>",
    "space-after": "<path d=\"M17.19,1.25h-8.12c-.17,0-.31.14-.31.31v.62c0,.17.14.31.31.31h8.12c.17,0,.31-.14.31-.31v-.62c0-.17-.14-.31-.31-.31Z\"/><path d=\"M19.69,5h-10.62c-.17,0-.31.14-.31.31v.62c0,.17.14.31.31.31h10.62c.17,0,.31-.14.31-.31v-.62c0-.17-.14-.31-.31-.31Z\"/><path d=\"M17.19,8.75h-8.12c-.17,0-.31.14-.31.31v.62c0,.17.14.31.31.31h8.12c.17,0,.31-.14.31-.31v-.62c0-.17-.14-.31-.31-.31Z\"/><path d=\"M4.26,12.6s-.1-.06-.16-.07-.12,0-.17.03c-.05.03-.1.07-.13.12-.03.05-.05.11-.05.17v2.16H.31c-.08,0-.16.03-.22.09-.06.06-.09.14-.09.22v.62c0,.08.03.16.09.22.06.06.14.09.22.09h3.44v2.18c0,.06.02.12.05.17.03.05.08.09.13.12.05.03.11.03.17.03.06,0,.11-.03.16-.07l3.24-3.04-3.24-3.02Z\" fill-rule=\"evenodd\"/><path d=\"M8.75,12.81v5.62c0,.08.03.16.09.22.06.06.14.09.22.09h10.62c.08,0,.16-.03.22-.09s.09-.14.09-.22v-5.62c0-.08-.03-.16-.09-.22s-.14-.09-.22-.09h-10.62c-.08,0-.16.03-.22.09-.06.06-.09.14-.09.22ZM18.75,17.5h-8.75v-3.75h8.75v3.75Z\" fill-rule=\"evenodd\"/>",
    "space-middle": "<path d=\"M20.17,17.88h-11.16c-.18,0-.33.15-.33.33v.66c0,.18.15.33.33.33h11.16c.18,0,.33-.15.33-.33v-.66c0-.18-.15-.33-.33-.33Z\"/><path d=\"M20.17.81h-11.16c-.18,0-.33.15-.33.33v.66c0,.18.15.33.33.33h11.16c.18,0,.33-.15.33-.33v-.66c0-.18-.15-.33-.33-.33Z\"/><path d=\"M17.55,4.75h-8.53c-.18,0-.33.15-.33.33v.66c0,.18.15.33.33.33h8.53c.18,0,.33-.15.33-.33v-.66c0-.18-.15-.33-.33-.33Z\"/><path d=\"M3.98,8.8s-.11-.07-.17-.07c-.06,0-.12,0-.18.03-.06.03-.1.07-.14.12-.03.05-.05.11-.05.18v2.27H-.17c-.09,0-.17.03-.23.1-.06.06-.1.14-.1.23v.66c0,.09.03.17.1.23.06.06.15.1.23.1h3.61v2.29c0,.06.02.12.05.18.03.05.08.09.14.12.06.03.12.04.18.03.06,0,.12-.03.17-.07l3.4-3.19-3.4-3.17Z\" fill-rule=\"evenodd\"/><path d=\"M8.69,9.02v5.91c0,.09.03.17.1.23.06.06.15.1.23.1h11.16c.09,0,.17-.03.23-.1s.1-.15.1-.23v-5.91c0-.09-.03-.17-.1-.23-.06-.06-.15-.1-.23-.1h-11.16c-.09,0-.17.03-.23.1-.06.06-.1.15-.1.23ZM19.19,13.94h-9.19v-3.94h9.19v3.94Z\" fill-rule=\"evenodd\"/>",
    "do-not-align-baseline-grid": "<path d=\"M.31,5h8.12c.17,0,.31-.14.31-.31v-.62c0-.17-.14-.31-.31-.31H.31c-.17,0-.31.14-.31.31v.62c0,.17.14.31.31.31Z\"/><path d=\"M.31,8.75h8.12c.17,0,.31-.14.31-.31v-.62c0-.17-.14-.31-.31-.31H.31c-.17,0-.31.14-.31.31v.62c0,.17.14.31.31.31Z\"/><path d=\"M8.44,11.25H.31c-.17,0-.31.14-.31.31v.62c0,.17.14.31.31.31h8.12c.17,0,.31-.14.31-.31v-.62c0-.17-.14-.31-.31-.31Z\"/><path d=\"M11.56,8.75h8.12c.17,0,.31-.14.31-.31v-.62c0-.17-.14-.31-.31-.31h-8.12c-.17,0-.31.14-.31.31v.62c0,.17.14.31.31.31Z\"/><path d=\"M11.56,12.5h8.12c.17,0,.31-.14.31-.31v-.62c0-.17-.14-.31-.31-.31h-8.12c-.17,0-.31.14-.31.31v.62c0,.17.14.31.31.31Z\"/><path d=\"M11.56,16.25h8.12c.17,0,.31-.14.31-.31v-.62c0-.17-.14-.31-.31-.31h-8.12c-.17,0-.31.14-.31.31v.62c0,.17.14.31.31.31Z\"/>",
    "create-new-style": "<path d=\"M1.54,1.54h16.92v16.92H1.54V1.54ZM.92,0C.42,0,0,.4,0,.91c0,0,0,.01,0,.02v18.31c0,.42.34.77.77.77h18.31c.51,0,.92-.4.92-.91,0,0,0-.01,0-.02V.92c0-.51-.4-.92-.91-.92,0,0-.01,0-.02,0H.92Z\" fill-rule=\"evenodd\"/><path d=\"M9.62,4.62c-.21,0-.38.17-.38.38h0v4.23h-4.23c-.21,0-.38.17-.38.38h0v.77c0,.21.17.38.38.38h4.23v4.23c0,.21.17.38.38.38h.77c.21,0,.38-.17.38-.38h0v-4.23h4.23c.21,0,.38-.17.38-.38h0v-.77c0-.21-.17-.38-.38-.38h-4.23v-4.23c0-.21-.17-.38-.38-.38h-.77Z\" fill-rule=\"evenodd\"/>",
    "create-new-style-group": "<path d=\"M19.38,4.38h-8.96s-2.06-2.12-2.06-2.12c-.24-.24-.56-.38-.9-.38H1.25c-.69,0-1.25.56-1.25,1.25v14.38c0,.35.28.62.62.62h18.75c.35,0,.62-.28.62-.62V5c0-.35-.28-.62-.62-.62ZM1.25,3.13h6.21l2.43,2.5H1.25v-2.5Z\" fill-rule=\"evenodd\"/>",
    "quick-apply": "<path d=\"M9.43,0L3.75,11.25l6.38-1.68c.17-.04,.34,.06,.38,.22,.01,.06,.01,.11,0,.17l-3.01,10.04L16.25,5l-6.85,2.28c-.16,.05-.34-.03-.4-.2-.02-.07-.02-.15,0-.22L11.86,0h-2.43Z\" fill-rule=\"evenodd\"/>",
    "add-selected-style-to-CC-libraries": "<path d=\"M20,4.23v13.85c0,.42-.34.77-.77.77h-8.08c-.21,0-.38-.17-.38-.38v-.77c0-.21.17-.38.38-.38h7.31V5h-1.54v6.15l-2.31-1.54-2.31,1.54v-6.15h-6.15v2.69c0,.21-.17.38-.38.38h-.77c-.21,0-.38-.17-.38-.38v-3.46c0-.42.34-.77.77-.77h10v-1.54H3.08v5.77c0,.21-.17.38-.38.38h-.77c-.21,0-.38-.17-.38-.38V1.15c0-.42.34-.77.77-.77h13.85c.42,0,.77.34.77.77v2.31h2.31c.42,0,.77.34.77.77ZM5.21,10.47c-.15-.13-.38-.12-.51.03-.06.07-.09.15-.09.24v3.48H.38c-.21,0-.38.17-.38.38v.77c0,.21.17.38.38.38h4.23v3.48c0,.2.16.36.36.36.09,0,.17-.03.24-.09l4.86-4.25c.15-.13.17-.36.03-.51-.01-.01-.02-.02-.03-.03l-4.86-4.25Z\" fill-rule=\"evenodd\"/>",
    "style-override-highlight": "<path d=\"M1.25,16.25H3.75v1.25H.62c-.35,0-.62-.28-.62-.62V3.12c0-.35,.28-.62,.62-.62H3.75v1.25H1.25v12.5ZM16.25,2.5v1.25h2.5v12.5h-2.5v1.25h3.12c.35,0,.62-.28,.62-.62V3.13c0-.35-.28-.62-.62-.62h-3.12Zm-6.25,11.89c-1.06,.54-2.24,.82-3.43,.81-1.99,0-3.49-.97-3.49-2.94s1.86-2.88,4.18-2.88c.69,0,1.09,.02,1.29,.04v-.45c0-.11,0-.21-.02-.32-.36-2.39-3.54-1.48-4.48-.99-.05,.02-.1,0-.12-.04,0-.02-.01-.03,0-.05v-1.14c0-.06,.04-.12,.09-.15,2.33-1.07,5.98-.93,5.98,2.96v5.16Zm-1.44-3.74c-.41-.05-.82-.08-1.24-.08-1.82,0-2.7,.62-2.7,1.67,0,.84,.58,1.67,2.23,1.67,.58,0,1.16-.1,1.71-.32v-2.94Z\" fill-rule=\"evenodd\"/><path d=\"M17.5,9.69v-.62c0-.17-.14-.31-.31-.31h-2.19v-2.19c0-.17-.14-.31-.31-.31h-.62c-.17,0-.31,.14-.31,.31v2.19h-2.19c-.17,0-.31,.14-.31,.31v.62c0,.17,.14,.31,.31,.31h2.19v2.19c0,.17,.14,.31,.31,.31h.62c.17,0,.31-.14,.31-.31v-2.19h2.19c.17,0,.31-.14,.31-.31Z\" fill-rule=\"evenodd\"/>",
    "delete": "<g><path d=\"M9.17,7.17v9c-.02.25.16.47.42.5h.83c.25-.03.44-.25.42-.5V7.17c.02-.25-.16-.47-.42-.5h-.83c-.25.03-.44.25-.42.5Z\" fill-rule=\"evenodd\"/><path d=\"M5.83,7.17v9c-.02.25.16.47.42.5h.83c.25-.03.44-.25.42-.5V7.17c.02-.25-.16-.47-.42-.5h-.83c-.25.03-.44.25-.42.5Z\" fill-rule=\"evenodd\"/><path d=\"M18.75,3.33h-4.58c0-1.84-1.49-3.33-3.33-3.33h-1.67c-1.84,0-3.33,1.49-3.33,3.33H1.25c-.23,0-.42.19-.42.42v.83c0,.23.19.42.42.42h1.25v13.33c0,.92.75,1.67,1.67,1.67h11.67c.92,0,1.67-.75,1.67-1.67V5h1.25c.23,0,.42-.19.42-.42v-.83c0-.23-.19-.42-.42-.42ZM7.5,2.5c0-.46.37-.83.83-.83h3.33c.46,0,.83.37.83.83v.83h-5v-.83ZM15.83,18.33H4.17V5h11.67v13.33Z\" fill-rule=\"evenodd\"/><path d=\"M12.92,16.67h.83c.25-.03.44-.25.42-.5V7.17c.02-.25-.16-.47-.42-.5h-.83c-.25.03-.44.25-.42.5v9c-.02.25.16.47.42.5Z\" fill-rule=\"evenodd\"/></g>",
    "clear-attribute-not-defined": "<path d=\"M2.11,5.79h5.27v5.27H2.11v-5.27Z\" fill=\"var(--idt-cut, #4b4b4b)\"/><path d=\"M8.43,7.89v-3.16H1.05v7.37h3.16v3.16h7.37v-7.37h-3.16ZM2.11,11.05v-5.27h5.27v5.27H2.11ZM9.48,13.16h-3.16v-1.05h2.11v-2.11h1.05v3.16Z\"/><path d=\"M8.43,10h1.05v3.16h-3.16v-1.05h2.11v-2.11Z\" opacity=\".65\" fill=\"var(--idt-cut, #4b4b4b)\"/><path d=\"M20,11.05c0-2.1-1.2-3.16-3.15-3.16h-1.05v-1.81c0-.05-.02-.1-.04-.15-.03-.04-.07-.08-.12-.1-.05-.02-.1-.03-.15-.01-.05.01-.1.04-.13.07l-2.71,2.53,2.71,2.53s.08.06.13.07c.05.01.1,0,.15-.01.05-.02.09-.05.12-.1.03-.04.04-.09.04-.15v-1.81h1.05c1.56,0,2.14.6,2.14,2.11s-.58,2.11-2.14,2.11h-2.37c-.07,0-.14.03-.19.08-.05.05-.08.12-.08.19v.53c0,.07.03.14.08.19.05.05.12.08.19.08h2.37c1.96,0,3.15-1.07,3.15-3.16Z\" fill-rule=\"evenodd\"/><path d=\"M12.35,8.42l.29-.25v-1.33h-3.16v-3.16H0v9.48h3.16v3.16h9.48v-7.65l-.29-.25ZM11.59,15.27h-7.37v-3.16H1.05v-7.37h7.37v3.16h3.16v7.37Z\" opacity=\".65\" fill=\"var(--idt-cut, #4b4b4b)\"/>",
    "clear-override": "<path d=\"M19.47,5.88l-3,3v-1.53c0-.08-.03-.15-.09-.21-.06-.06-.13-.09-.21-.09h-.59c-.08,0-.15.03-.21.09-.06.06-.09.13-.09.21v2.06h-2.06c-.08,0-.15.03-.21.09-.06.06-.09.13-.09.21v.59c0,.08.03.15.09.21.06.06.13.09.21.09h1.53l-3,3,.53.53,3-3v1.53c0,.08.03.15.09.21s.13.09.21.09h.59c.08,0,.15-.03.21-.09s.09-.13.09-.21v-2.06h2.06c.08,0,.15-.03.21-.09.06-.06.09-.13.09-.21v-.59c0-.08-.03-.15-.09-.21-.06-.06-.13-.09-.21-.09h-1.53l3-3-.53-.53Z\" fill-rule=\"evenodd\"/><path d=\"M0,5.29v9.41c0,.16.06.31.17.42.11.11.26.17.42.17h9.41c.16,0,.31-.06.42-.17.11-.11.17-.26.17-.42V5.29c0-.16-.06-.31-.17-.42-.11-.11-.26-.17-.42-.17H.59c-.16,0-.31.06-.42.17-.11.11-.17.26-.17.42ZM9.41,9.41h-1.18v1.18h1.18v2.35h-1.18v1.18h-2.35v-1.18h-1.18v1.18h-2.35v-1.18h-1.18v-2.35h1.18v-1.18h-1.18v-2.35h1.18v-1.18s2.35,0,2.35,0v1.18h1.18v-1.18h2.35v1.18h1.18s0,2.35,0,2.35Z\" fill-rule=\"evenodd\"/>",
    "clear-override-style": "<path d=\"M19.55,6.5l-2.55,2.55v-1.3c0-.07-.03-.13-.07-.18-.05-.05-.11-.07-.18-.07h-.5c-.07,0-.13.03-.18.07-.05.05-.07.11-.07.18v1.75h-1.75c-.07,0-.13.03-.18.07-.05.05-.07.11-.07.18v.5c0,.07.03.13.07.18.05.05.11.07.18.07h1.3l-2.55,2.55.45.45,2.55-2.55v1.3c0,.07.03.13.07.18.05.05.11.07.18.07h.5c.07,0,.13-.03.18-.07.05-.05.07-.11.07-.18v-1.75h1.75c.07,0,.13-.03.18-.07.05-.05.07-.11.07-.18v-.5c0-.07-.03-.13-.07-.18-.05-.05-.11-.07-.18-.07h-1.3l2.55-2.55-.45-.45Z\" fill-rule=\"evenodd\"/><path d=\"M0,4.5v11h12V4.5H0ZM3,14.5H1v-1h2v1ZM3,12.5H1v-2h2v2ZM3,9.5H1v-2h2v2ZM10,13.5h-5v-5h5v5ZM11,6.5H1v-1h10v1Z\" fill-rule=\"evenodd\"/>",
    "clear-override-selection": "<path d=\"M5,3.75h-1.12c-1.92-.03-3.56,1.36-3.85,3.26-.27,2.06,1.18,3.94,3.23,4.21.16.02.32.03.48.03.44,0,1.25-.03,1.25-.03v4.72c0,.17.14.31.31.31h.62c.17,0,.31-.14.31-.31V5h2.5v10.94c0,.17.14.31.31.31h.62c.17,0,.31-.14.31-.31V4.38c0-.35-.28-.62-.62-.62h-4.37Z\" fill-rule=\"evenodd\"/><path d=\"M19.44,5.63l-3.19,3.19v-1.62c0-.17-.14-.31-.31-.31h-.62c-.17,0-.31.14-.31.31v2.19h-2.19c-.17,0-.31.14-.31.31v.62c0,.17.14.31.31.31h1.62l-3.19,3.19.56.56,3.19-3.19v1.62c0,.17.14.31.31.31h.62c.17,0,.31-.14.31-.31v-2.19h2.19c.17,0,.31-.14.31-.31v-.62c0-.17-.14-.31-.31-.31h-1.62l3.19-3.19-.56-.56Z\" fill-rule=\"evenodd\"/>",
    "text-frame": "<path d=\"M3,2h14v16H3V2ZM1,1v18c0,.27.11.52.29.71.19.19.44.29.71.29h16c.27,0,.52-.11.71-.29.19-.19.29-.44.29-.71V1c0-.27-.11-.52-.29-.71-.19-.19-.44-.29-.71-.29H2c-.27,0-.52.11-.71.29-.19.19-.29.44-.29.71Z\" fill-rule=\"evenodd\"/><path d=\"M14.75,4c.07,0,.13.03.18.07.05.05.07.11.07.18v3.5c0,.07-.03.13-.07.18-.05.05-.11.07-.18.07h-1.5c-.07,0-.13-.03-.18-.07-.05-.05-.07-.11-.07-.18v-1.75h-2v8h1.75c.07,0,.13.03.18.07.05.05.07.11.07.18v1.5c0,.07-.03.13-.07.18-.05.05-.11.07-.18.07h-5.5c-.07,0-.13-.03-.18-.07-.05-.05-.07-.11-.07-.18v-1.5c0-.07.03-.13.07-.18.05-.05.11-.07.18-.07h1.75V6h-2v1.74c0,.07-.03.13-.07.18s-.11.07-.18.07h-1.5c-.07,0-.13-.03-.18-.07-.05-.05-.07-.11-.07-.18v-3.49c0-.07.03-.13.07-.18.05-.05.11-.07.18-.07h9.5Z\" fill-rule=\"evenodd\"/>",
    "view-style-packs": "<path d=\"M19.41,4.12h-9.61s-1.94-2-1.94-2c-.22-.23-.53-.36-.85-.36H1.18c-.65,0-1.18.53-1.18,1.18v14.71c0,.32.26.59.59.59h17.65c.32,0,1.76-.26,1.76-.59V4.71c0-.32-.26-.59-.59-.59ZM1.18,2.94h5.84l2.29,2.35H1.18v-2.35ZM16.46,11.71l-4.26,4.87c-.33.38-.93,0-.74-.46l1.44-3.41-2.03-.87c-.47-.2-.61-.81-.27-1.2l4.26-4.87c.33-.38.93,0,.74.46l-2.61,3.41,3.21.87c.47.2.61.81.27,1.2Z\"/><path d=\"M16.46,11.71l-4.26,4.87c-.33.38-.93,0-.74-.46l1.44-3.41-2.03-.87c-.47-.2-.61-.81-.27-1.2l4.26-4.87c.33-.38.93,0,.74.46l-2.61,3.41,3.21.87c.47.2.61.81.27,1.2Z\" opacity=\".65\" fill=\"var(--idt-cut, #4b4b4b)\"/>"
  };

  const escape = text => String(text).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const path = d => '<path d="'+d+'"/>';
  const rect = (x,y,width,height) => '<rect x="'+x+'" y="'+y+'" width="'+width+'" height="'+height+'"/>';
  const stroke = d => '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.35" d="'+d+'"/>';
  const arrowLeft = path("M1 9h6V6l4 4-4 4v-3H1z");
  const anA = path("M6.5 15v-.9h1.7l4.4-10.8h1.8l4.1 10.8h1.2v.9H14v-.9h1.5l-.9-2.5H10l-1 2.5h1.5v.9zm3.9-4.4h3.8l-1.8-4.8z");
  function lineSet(segments) {
    return segments.map(([x,y,w])=>rect(x,y,w,1.4)).join("");
  }
  function justification(last) {
    const x = last === "center" ? 6 : last === "right" ? 10 : 1;
    return lineSet([[1,2,18],[1,6,18],[1,10,18],[1,14,18],[x,18,9]]);
  }
  function indent(left,first) {
    const marks = first ? [[8,3,11],[4,7,15],[4,11,13],[4,15,15]] : [[8,3,11],[8,7,11],[8,11,9],[8,15,11]];
    const y = first ? -6 : 0;
    return '<g'+(left?'':' transform="translate(20 0) scale(-1 1)"')+'>'+lineSet(marks)+'<g transform="translate(-1 '+y+') scale(.64 1)">'+arrowLeft+'</g></g>';
  }
  function cellDiagram(axis) {
    return stroke("M1.6 2h16.8v16H1.6z"+(axis==="rows"?"M2 7.2h16M2 12.8h16":"M7.2 2.6v14.8M12.8 2.6v14.8"));
  }
  function cellAlignment(edge) {
    const lines = edge === "top" ? [3,6,9] : edge === "center" ? [6,9,12] : edge === "bottom" ? [9,12,15] : [3,9,15];
    return lineSet(lines.map(y=>[1,y,18]));
  }
  function typeRotation(angle) {
    return '<g transform="rotate('+angle+' 10 10)">'+path("M3 3h14l.6 4.3h-1.2q-.8-3-3.2-3h-1.5v12.2h2.2V18h-8v-1.5h2.2V4.3H6.6q-2.2 0-3.2 3H2.3z")+'</g>';
  }
  const drawnInk = {
    "point-size":'<g transform="translate(5 -1) scale(.96)">'+typeRotation(0)+'</g><g transform="translate(-1.4 7) scale(.58)">'+typeRotation(0)+'</g>',
    "justify-left":justification("left"), "justify-center":justification("center"), "justify-right":justification("right"),
    "to-spine":stroke("M10 1v18")+lineSet([[1,3,7],[3,7,5],[1,11,7],[4,15,4],[12,3,7],[12,7,5],[12,11,7],[12,15,4]]),
    "away-spine":stroke("M10 1v18")+lineSet([[1,3,7],[1,7,5],[1,11,7],[1,15,4],[12,3,7],[14,7,5],[12,11,7],[15,15,4]]),
    "indent-left":indent(true,false), "indent-right":indent(false,false),
    "indent-first":indent(true,true), "indent-last":indent(false,true),
    "drop-lines":'<g transform="translate(-5 0)">'+anA+'</g>'+lineSet([[14,4,5],[14,8,5],[14,12,5],[1,17,18]]),
    "drop-characters":'<g transform="translate(-3 1) scale(.8)">'+anA+'</g><g transform="translate(8 3) scale(.6)">'+anA+'</g>'+lineSet([[1,16,18],[1,19,18]]),
    "grid-on":lineSet([[1,4,7],[1,8,7],[1,12,7],[1,16,7],[11,4,8],[11,8,8],[11,12,8],[11,16,8]]),
    "check-small":stroke("m3.2 10.5 4.3 4.2L17 4.9"),
    "search":'<circle cx="8" cy="8" r="4.75" fill="none" stroke="currentColor" stroke-width="1.6"/>'+stroke("m11.4 11.5 4.8 4.7"),
    "magnify-small":path("m1 15 4-5 2.4 2.5 2.5-3 4 5.5z"), "magnify-large":path("M1 16 7 7l3.4 4 3-4.8 5.3 9.8z"),
    "row-count":cellDiagram("rows"), "column-count":cellDiagram("columns"),
    "row-height":stroke("M2 2h16v16H2zM4 5h12M4 15h12M10 5v10m-2-8 2-2 2 2m-4 6 2 2 2-2"),
    "column-width":stroke("M2 2h16v16H2zM5 4v12m10-12v12M5 10h10m-8-2-2 2 2 2m6-4 2 2-2 2"),
    "vertical-top":cellAlignment("top"), "vertical-middle":cellAlignment("center"),
    "vertical-bottom":cellAlignment("bottom"), "vertical-justify":cellAlignment("justify"),
    "rotate-0":typeRotation(0), "rotate-90":typeRotation(90), "rotate-180":typeRotation(180), "rotate-270":typeRotation(270),
    "inset-top":stroke("M2 1.5h16v17H2zM10 3v4m-2-2 2 2 2-2")+lineSet([[5,9,10],[5,12,10],[5,15,10]]),
    "inset-bottom":stroke("M2 1.5h16v17H2zM10 17v-4m-2 2 2-2 2 2")+lineSet([[5,4,10],[5,7,10],[5,10,10]]),
    "inset-left":stroke("M2 1.5h16v17H2zM4 10h5m-2-2 2 2-2 2")+lineSet([[10,5,5],[10,8,5],[10,11,5],[10,14,5]]),
    "inset-right":stroke("M2 1.5h16v17H2zM16 10h-5m2-2-2 2 2 2")+lineSet([[5,5,5],[5,8,5],[5,11,5],[5,14,5]]),
    "link-insets":stroke("m8.4 11.7 3.2-3.4m-6.4.5-2 2.1c-3.1 3.2 1.4 7.6 4.4 4.6l3.3-3.3m-1.7-4.5 3.3-3.4c3.1-3.1 7.6 1.3 4.6 4.5l-2.3 2.3"),
    "no-format":stroke("M3 3l14 14M8 13l-3 1 .8-2.7M7.2 10.7l2.2 2.1m4.4-4.4L16 6.1l-2-2-2.2 2.2"),
    "style-import":stroke("M10 2v9m-3-3 3 3 3-3")+path("M2 12h5l2 2h3l2-2h4v5H2z"),
    "frame-default":stroke("M3 3h14v14H3z")+[[2,2],[15,2],[2,15],[15,15]].map(([x,y])=>rect(x,y,3,3)).join("")
  };
  function glyph(name) {
    return '<svg class="idt-icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">'+(nativeInk[name] || drawnInk[name])+'</svg>';
  }
  const box = (content, css="") => '<div class="id25 idt '+css+'">'+content+'</div>';
  const zone = content => '<div class="idt-zone">'+content+'</div>';
  const pair = (left,right) => '<div class="idt-pair">'+left+right+'</div>';
  const arrow = '<i class="idt-arrow"></i>';
  function selectField(value, className="") {
    return '<span class="idt-select '+className+'"><span>'+escape(value)+'</span>'+arrow+'</span>';
  }
  function numberField(value,menu=false) {
    return '<span class="idt-value"><i class="idt-spinner"></i><span>'+escape(value)+'</span>'+(menu?arrow:'')+'</span>';
  }
  function parameter(name,value,menu=false) {
    return '<span class="idt-parameter">'+glyph(name)+numberField(value,menu)+'</span>';
  }
  function opt(name,current=false) {
    return '<span class="idt-tool'+(current?' idt-active':'')+'">'+glyph(name)+'</span>';
  }

  const character = box(zone(
    '<div class="idt-font"><span class="idt-select idt-font-family">'+glyph("search")+'<i class="idt-mini-arrow"></i><span>Minion Pro</span>'+arrow+'</span>'+selectField("Regular")+'</div>'+
    pair(parameter("point-size","12 pt",true),parameter("leading","(14.4 pt)",true))+
    pair(parameter("kerning","Metrics",true),parameter("tracking","0",true))
  )+zone(
    pair(parameter("vertical-scale","100%",true),parameter("horizontal-scale","100%",true))+
    pair(parameter("baseline-shift","0 pt"),parameter("text-skew","0°"))
  )+zone('<div class="idt-language">Language: '+selectField("English: USA")+'</div>'),"idt-character");

  const pAlignment = ["left-align-text","center-align","right-align","justify-left","justify-center","justify-right","text-justify-all","to-spine","away-spine"];
  const paragraph = box(zone(
    '<div class="idt-tools idt-para-tools">'+pAlignment.map((name,i)=>opt(name,i===0)).join("")+'</div>'+
    pair(parameter("indent-left","0p0"),parameter("indent-right","0p0"))+
    pair(parameter("indent-first","0p0"),parameter("indent-last","0p0"))
  )+zone(
    pair(parameter("space-before","0p0"),parameter("space-after","0p6"))+
    '<div class="idt-pair"><span class="idt-parameter">'+glyph("space-middle")+selectField("Ignore")+'</span></div>'
  )+zone(
    pair(parameter("drop-lines","0"),parameter("drop-characters","1"))+
    '<div class="idt-para-end"><span class="idt-check"><i>'+glyph("check-small")+'</i>Hyphenate</span><span class="idt-tools">'+opt("do-not-align-baseline-grid",true)+opt("grid-on")+'</span></div>'
  ),"idt-paragraph");

  const punctuation = ["!","\"","#","$","%","&","'","(",")","*","+",",","-",".","/","0","1","2","3","4","5","6","7","8","9",":",";","<","=",">","?","@"];
  const glyphsPanel = box(
    '<div class="idt-glyph-top"><div>Recently Used:</div><div class="idt-recent">'+["©","—","°","•","","","","",""].map(c=>'<b>'+c+'</b>').join("")+'</div>'+
    '<div class="idt-search">'+glyph("search")+arrow+'<span>Search by Name, Unicode value or Character / Glyph ID</span></div>'+
    '<div class="idt-filter">Show: '+selectField("Entire Font")+'</div></div>'+
    '<div class="idt-glyph-grid">'+punctuation.map(c=>'<span>'+escape(c)+'</span>').join("")+'</div>'+
    '<div class="idt-glyph-foot">'+selectField("Minion Pro")+selectField("Regular")+
    '<span class="idt-zoom">'+glyph("magnify-small")+glyph("magnify-large")+'</span></div>',"idt-glyphs");

  const table = box(zone(
    pair(parameter("row-count","3"),parameter("column-count","3"))
  )+zone(
    pair('<span class="idt-parameter">'+glyph("row-height")+selectField("At Least")+'</span>',numberField("1p0"))+
    '<div class="idt-pair">'+parameter("column-width","6p0")+'</div>'
  )+zone(
    '<div class="idt-tools idt-cell-options">'+["vertical-top","vertical-middle","vertical-bottom","vertical-justify"].map((name,i)=>opt(name,i===0)).join("")+
    '<i class="idt-toolspace"></i>'+["rotate-0","rotate-90","rotate-180","rotate-270"].map((name,i)=>opt(name,i===0)).join("")+'</div>'
  )+zone(
    '<div class="idt-insets"><div>'+parameter("inset-top","0p4")+parameter("inset-bottom","0p4")+'</div>'+
    '<span class="idt-link">'+glyph("link-insets")+'</span><div>'+parameter("inset-left","0p4")+parameter("inset-right","0p4")+'</div></div>'
  ),"idt-table");

  function stylePanel(current, names, options={}) {
    const head = '<div class="idt-current"><span>'+escape(current)+'</span>'+
      (options.text ? glyph("style-override-highlight") : '')+glyph("quick-apply")+'</div>';
    const rows = names.map(([name,badge]) => '<div class="idt-style-row'+(name===current?' idt-selected':'')+'">'+
      '<span>'+escape(name)+'</span>'+(badge?glyph(badge):'')+'</div>').join("");
    const extra = options.text && !options.paragraph ? '<div class="idt-style-drop">'+glyph("style-import")+'</div>' : '';
    const isObject = options.kind === "object";
    const clear = options.text ? (options.paragraph? "clear-override-selection":null) : (isObject? "clear-override": "clear-override-style");
    return box(head+'<div class="idt-style-list">'+rows+extra+'</div><div class="idt-footer">'+
      (options.text ? '<span class="idt-library">'+glyph("add-selected-style-to-CC-libraries")+'</span>' : '')+
      (options.paragraph?glyph("view-style-packs"):'')+glyph("create-new-style-group")+
      (isObject||options.kind==="cell"?'<span class="idt-dim">'+glyph("clear-attribute-not-defined")+'</span>':'')+
      (clear?'<span class="idt-dim">'+glyph(clear)+'</span>':'')+glyph("create-new-style")+glyph("delete")+
      '</div>',"idt-styles");
  }
  const characterStyles = stylePanel("Species Name",[["[None]","no-format"],["Species Name"],["Site Code"]],{text:true});
  const paragraphStyles = stylePanel("Section Heading",[["[Basic Paragraph]"],["Section Heading"],["Field Notes"],["Photo Caption"]],{text:true,paragraph:true});
  const objectStyles = stylePanel("Plate Frame",[["[None]","no-format"],["[Basic Graphics Frame]","frame-default"],["[Basic Text Frame]","text-frame"],["Plate Frame"],["Field Note Box"]],{kind:"object"});
  const tableStyles = stylePanel("Survey Grid",[["[Basic Table]"],["Survey Grid"],["Field Rules"]]);
  const cellStyles = stylePanel("Alert Cell",[["[None]","no-format"],["Alert Cell"],["Count Entry"]],{kind:"cell"});
  const guide = "https://helpx.adobe.com/indesign/desktop/";
  const typography = guide+"format-and-style-text/composition-and-text-wrapping/apply-and-manage-text-formatting.html";
  const textStyles = guide+"format-and-style-text/text-styles/create-and-edit-text-styles.html";
  const tableAndCellStyles = guide+"add-tables-and-data/table-and-cell-styles/table-and-cell-styles.html";
  const task = (prompt,effect,before,target) => ({prompt,effect,before,target});
  function panel(name,group,shortcut,use,cue,sources,body,...tasks) {
    return {name,group,shortcut,use,cue,sources,body,tasks};
  }
  return [
    panel("Character","Type & Tables","Ctrl+T",
      "Format selected letters directly. Set their typeface, size, leading, kerning, or tracking.",
      "Two stacked font menus sit above paired controls. The VA with a double arrow adjusts tracking.",
      [typography],character,
      task("The letters in MARSH NOTES are spread too far apart. Open the dedicated type controls and set tracking for those selected letters to 0.","idTrackLabel","The letters of MARSH NOTES are widely spaced.","The same letters are set with normal tracking."),
      task("The scientific name is too small. Use the point-size control to enlarge just the selected words Ardea herodias.","idSizeSpecies","The scientific name appears in small type.","The scientific name appears in larger type.")),
    panel("Paragraph","Type & Tables","Ctrl+Alt+T",
      "Set how whole paragraphs align and how much space or indentation surrounds them.",
      "A row of alignment and justification icons sits above the indent, spacing, and drop-cap fields.",
      [typography,guide+"format-and-style-text/composition-and-text-wrapping/add-or-remove-paragraph-rules.html"],paragraph,
      task("Center the photo caption between the left and right edges of its existing text frame. Find the dedicated text-alignment controls.","idCenterCaption","The photo caption is flush left below the image.","The caption is centered below the image."),
      task("The two field notes run together. Add Space After to the first paragraph so the gap follows the text when it reflows.","idSpaceAfter","The two field-note paragraphs sit close together.","Extra space separates the two paragraphs.")),
    panel("Glyphs","Type & Tables","Alt+Shift+F11",
      "Browse the characters in a typeface and insert an individual character at the text cursor.",
      "The Recently Used strip and search field sit above a grid of characters. The font and style selectors are at the bottom.",
      [guide+"language-and-proofing/glyphs-characters-and-expressions/insert-glyphs-and-special-characters.html"],glyphsPanel,
      task("Begin the CurioForge photo credit with a copyright sign. Find the symbol in the current font’s character grid and double-click it.","idCopyrightGlyph","The photo credit reads CurioForge.","The photo credit reads © CurioForge."),
      task("Replace the short hyphen between Dawn and Dusk with an em dash. Open the font’s searchable character grid to find it.","idEmDashGlyph","A short hyphen separates Dawn-Dusk.","An em dash separates Dawn—Dusk.")),
    panel("Table","Type & Tables","Shift+F9",
      "Set a table’s row and column counts, row height, column width, and cell formatting.",
      "Two grid icons mark the row and column counts. At Least beside the row-height value sets the minimum height.",
      [guide+"add-tables-and-data/format-tables/resize-columns-rows-and-tables.html","https://www.adobe.com/learn/indesign/web/indesign-creating-a-table"],table,
      task("Leave room for one more observation at the bottom of the survey. Use the row-count field to add a blank body row.","idAddSurveyRow","Two body rows appear below the survey headings.","A third, empty body row is ready for the next observation."),
      task("The site-name column is too narrow. With the first column selected, enter a larger Column Width value for it.","idWidenSiteColumn","The site-name column has little room for its text.","The first column is wider.")),
    panel("Character Styles","Styles","Shift+F11",
      "Apply a named set of character attributes to selected text within a paragraph.",
      "The list starts with [None]. Species Name and Site Code are named treatments for an individual word or phrase.",
      [textStyles],characterStyles,
      task("Italicize the scientific name wherever it is selected by applying the saved Species Name treatment. The surrounding sentence keeps its formatting.","idSpeciesItalic","Ardea herodias appears in upright type.","The saved Species Name treatment makes the name italic."),
      task("Use the saved Site Code treatment on BR-04 inside the field note. It supplies the bold weight and teal color for the selected code.","idSiteCode","The site code matches the surrounding text.","BR-04 is bold and teal within the same line.")),
    panel("Paragraph Styles","Styles","F11",
      "Apply or redefine named formatting for entire paragraphs, including headings and body copy.",
      "The list starts with [Basic Paragraph]. Section Heading, Field Notes, and Photo Caption are stored in this document.",
      [textStyles],paragraphStyles,
      task("Give both section headings the same named Section Heading treatment so future edits to the definition update both headings.","idSectionHeads","The two section headings appear as ordinary text.","Both headings use the same bold teal treatment."),
      task("Two observation paragraphs picked up different formatting. Apply the saved Field Notes definition to each whole paragraph.","idBodyStyle","The two observation paragraphs use different type treatments.","Both observations use the Field Notes body treatment.")),
    panel("Object Styles","Styles","Ctrl+F7",
      "Apply named appearance and frame settings to graphic or text frames.",
      "The built-in [Basic Graphics Frame] and [Basic Text Frame] entries distinguish this list from the text style lists.",
      [guide+"add-graphics-and-media/manage-object-styles/manage-and-edit-object-styles.html"],objectStyles,
      task("Apply the saved Plate Frame treatment to the selected photo container. The preset supplies its ink border and can be reused on later photos.","idPlateFrame","The heron photo has a plain frame.","The Plate Frame treatment adds an ink border."),
      task("Apply the Field Note Box preset to the selected text frame so its tint and inset arrive together.","idNoteBox","The field note is in a plain text frame.","A tinted frame and inset set the field note apart.")),
    panel("Table Styles","Styles","",
      "Apply reusable formatting to the whole table, including alternating fills, rules, and assigned cell styles.",
      "The list includes [Basic Table]. Survey Grid and Field Rules are whole-table definitions saved in this document.",
      [tableAndCellStyles],tableStyles,
      task("With the cursor in the survey grid, apply its named Survey Grid design in one step to set the dark header and alternating body fills.","idSurveyGrid","The survey has a plain header and uniformly filled rows.","A dark header and alternating pale fills organize the survey."),
      task("Apply the saved Field Rules definition to both surveys. It replaces the full grid with matching horizontal rules throughout each table.","idSurveyRules","Both surveys have horizontal and vertical rules.","The two surveys share the Field Rules horizontal ruling.")),
    panel("Cell Styles","Styles","",
      "Apply saved formatting to selected table cells, including fills, strokes, insets, and an assigned paragraph style.",
      "The list starts with [None]. Alert Cell and Count Entry apply to selected cells inside a table.",
      [guide+"add-tables-and-data/table-and-cell-styles/apply-table-cell-styles.html",tableAndCellStyles],cellStyles,
      task("Select the single cell marked Low and apply the saved Alert Cell treatment to give that cell its orange fill.","idFlagCell","The cell containing Low has the same fill as its neighbors.","The Low cell is highlighted in orange."),
      task("Apply the reusable Count Entry treatment to just the two selected count cells. It assigns their bold teal, right-aligned number style.","idCountCell","The two counts use the ordinary cell formatting.","The selected counts appear bold, teal, and right-aligned."))
  ];
})();
