// [SEGURIDAD] Carga remota de código deshabilitada.
// Antes se descargaba y ejecutaba `game-min_custom.js` desde
// GitHub/CDN (oghb/haxball-client), lo que permitía ejecución de
// código de terceros dentro de la app. Ese bloque fue eliminado.
//
// Si se necesita restaurar, hacelo de forma consciente y auditando
// el contenido del script. Mientras tanto, algunas funciones que
// dependían de ese game-min custom (por ejemplo avatar/extrapolación)
// pueden no estar disponibles.

  var mainDocument = document;

  var dark_aqua = `.dialog,
  .room-view>.container {
    background-color: #001517
  }
  
  .room-view>.container>.teams .player-list-view .list {
    background-color: #011F23
  }
  
  .game-view>.bottom-section {
    background-color: #011F23
  }
  
  .stats-view {
    background-color: #011F23
  }
  
  .chatbox-view>.input input[type="text"] {
    color: #fff;
    background-color: #011a1d
  }
  
  .chatbox-view>.input input[type="text"]:focus {
    border: 1px solid #068273
  }
  
  .dialog button,
  .room-view>.container button {
    background-color: #0d5f55;
    transition: .2s
  }
  
  .game-view>.bottom-section button {
    background-color: #0d5f55;
    transition: .2s
  }
  
  .game-view>.bottom-section button:hover {
    background-color: #0e5048
  }
  
  .dialog button:hover,
  .room-view>.container button:hover {
    background-color: #0e5048
  }
  
  .room-view button:hover {
    background-color: #0e5048
  }
  
  .dialog button:disabled,
  .room-view>.container button:disabled:hover {
    background-color: #3e3e3e
  }
  
  .dialog>h1,
  .room-view>.container>h1 {
    border-bottom-color: #068273
  }
  
  .active-room {
    color: #19d6bf;
    !important;
  }
  
  .room-view button[data-hook="start-btn"] {
    background-color: #3a9933;
    transition: .2s
  }
  
  .settings-view .tabs .selected {
    background-color: #165e55
  }
  
  .settings-view .section select {
    background-color: #0c544c
  }
  
  .dialog .file-btn label,
  .room-view>.container .file-btn label {
    background-color: #0d5f55
  }
  
  .dialog .file-btn label:hover,
  .room-view>.container .file-btn label:hover {
    background-color: #0d5f55
  }
  
  .dialog .label-input,
  .room-view>.container .label-input {
    background-color: #0e5048
  }
  
  .dialog .file-btn label:hover,
  .room-view>.container .file-btn label:hover {
    background-color: #0e5048
  }
  
  .current {
    background: #037e6e!important
  }
  
  .music-item {
    background: #0d5f55!important
  }
  
  .music-delete {
    background: #0e5048!important
  }
  
  .settings-view .section select:hover {
    background-color: #0e5048
  }
  
  .replay-controls-view button {
    background-color: #0e5048
  }
  
  .replay-controls-view button:hover {
    background-color: #0e5048
  }
  
  .url-button {
    background-color: #0d5f55 !important;
  }
  
  .search-room{
      border: 1px solid #068273 !important;
  }
  
  .avatar-card{
    background: #011F23 !important;
  }
  
  .active-avatar{
    border: 2px solid #068273 !important;
  }
  
  .global-chat__loading-bar{
    background: #0d5f55 !important;
  }
  
  .global-chat{
    background: #011F23 !important;
    border-top: 3px solid #068273 !important;
  }
  
  .global-chat__toggle{
    background: #068273 !important;
      border: 2px solid #068273 !important;
  }
  
  .global-chat__send{
    background: #068273 !important;
  }
  
  .emoji-button{
    background: #068273 !important;
  }
  `
  var dark_purple = `.dialog,
  .room-view>.container {
    background-color: #0a0714
  }
  
  .room-view>.container>.teams .player-list-view .list {
    background-color: #0e0919
  }
  
  .game-view>.bottom-section {
    background-color: #010114
  }
  
  .stats-view {
    background-color: #010114
  }
  
  .chatbox-view>.input input[type="text"] {
    color: #fff;
    background-color: #0b081e
  }
  
  .chatbox-view>.input input[type="text"]:focus {
    border: 1px solid #390e72
  }
  
  .dialog button,
  .room-view>.container button {
    background-color: #390e72;
    transition: .2s
  }
  
  .game-view>.bottom-section button {
    background-color: #390e72;
    transition: .2s
  }
  
  .game-view>.bottom-section button:hover {
    background-color: #2f0c5e
  }
  
  .dialog button:hover,
  .room-view>.container button:hover {
    background-color: #2f0c5e
  }
  
  .room-view button:hover {
    background-color: #2f0c5e
  }
  
  .dialog button:disabled,
  .room-view>.container button:disabled:hover {
    background-color: #383838
  }
  
  .dialog>h1,
  .room-view>.container>h1 {
    border-bottom-color: #310d5f
  }
  
  .room-view button[data-hook="start-btn"] {
    background-color: #3a9933;
    transition: .2s
  }
  
  .settings-view .tabs .selected {
    background-color: #351a58
  }
  
  .settings-view .section select {
    background-color: #3f0f7e
  }
  
  .dialog .file-btn label,
  .room-view>.container .file-btn label {
    background-color: #310d5f
  }
  
  .dialog .file-btn label:hover,
  .room-view>.container .file-btn label:hover {
    background-color: #310d5f
  }
  
  .dialog .label-input,
  .room-view>.container .label-input {
    background-color: #371169
  }
  
  .dialog .file-btn label:hover,
  .room-view>.container .file-btn label:hover {
    background-color: #2f0763
  }
  
  .current {
    background: #48069d!important
  }
  
  .active-room {
    color: #7000ff !important
  }
  
  .music-item {
    background: #310d5f!important
  }
  
  .music-delete {
    background: #24074b!important
  }
  
  .settings-view .section select:hover {
    background-color: #301257
  }
  
  .replay-controls-view button {
    background-color: #310d5f
  }
  
  .replay-controls-view button:hover {
    background-color: #301257
  }
  
  .url-button {
    background-color: #390e72 !important;
  }
  
  .search-room{
      border: 1px solid #310d5f !important;
  }
  
  .avatar-card{
    background: #0e0919 !important;
  }
  
  .active-avatar{
    border: 2px solid #310d5f !important;
  }
  
  .global-chat__loading-bar{
    background: #390e72 !important;
  }
  
  
  
  .global-chat{
    background: #010114 !important;
    border-top: 3px solid #310d5f !important;
  }
  
  .global-chat__toggle{
    background: #310d5f !important;
      border: 2px solid #310d5f !important;
  }
  
  .global-chat__send{
    background: #390e72 !important;
  }
  
  .emoji-button{
    background: #390e72 !important;
  }
  `
  var red_theme = `.dialog,
  .room-view>.container {
    background-color: #0a0714
  }
  
  .room-view>.container>.teams .player-list-view .list {
    background-color: #0e0919
  }
  
  .game-view>.bottom-section {
    background-color: #010114
  }
  
  .stats-view {
    background-color: #010114
  }
  
  .chatbox-view>.input input[type="text"] {
    background-color: #0f0407
  }
  
  .dialog select,
  .room-view>.container select {
    background-color: #070513
  }
  
  .chatbox-view>.input input[type="text"]:focus {
    border: 1px solid #9e213c
  }
  
  .dialog button,
  .room-view>.container button {
    background-color: #9e213c;
    transition: .2s
  }
  
  .game-view>.bottom-section button {
    background-color: #9e213c;
    transition: .2s
  }
  
  .game-view>.bottom-section button:hover {
    background-color: #812439
  }
  
  .dialog button:hover,
  .room-view>.container button:hover {
    background-color: #812439
  }
  
  .room-view button:hover {
    background-color: #812439
  }
  
  .dialog>h1,
  .room-view>.container>h1 {
    border-bottom-color: #9b1d3a
  }
  
  .room-view button[data-hook="start-btn"] {
    background-color: #3a9933;
    transition: .2s
  }
  
  .settings-view .tabs .selected {
    background-color: #9b1d3a
  }
  
  .settings-view .section select {
    height: 25px;
    border: none;
    background-color: #8f233c;
    margin-left: 10px
  }
  
  .dialog .file-btn label,
  .room-view>.container .file-btn label {
    background-color: #8a2c42
  }
  
  .dialog .file-btn label:hover,
  .room-view>.container .file-btn label:hover {
    background-color: #881c35
  }
  
  .dialog .label-input,
  .room-view>.container .label-input {
    background-color: #8a2c42
  }
  
  .dialog .file-btn label:hover,
  .room-view>.container .file-btn label:hover {
    background-color: #7e1c29
  }
  
  .current {
    background: #ea2654!important
  }
  
  .music-item {
    background: #861d36!important
  }
  
  .active-room {
    color: #ff5161 !important;
    font-weight: 700
  }
  
  .room-view>.container>.teams .player-list-view.t-red button[data-hook="join-btn"] {
    color: #f69b9b
  }
  
  .music-delete {
    background: #77132a!important
  }
  
  .settings-view .section select:hover {
    background-color: #810b26
  }
  
  .replay-controls-view button {
    background-color: #8d122f
  }
  
  .replay-controls-view button:hover {
    background-color: #850c28
  }
  
  .chatbox-view>.log p.notice {
    color: #e68a8a
  }
  
  .dialog button:disabled,
  .room-view>.container button:disabled:hover {
    background-color: #383838
  }
  
  .url-button {
    background-color: #9e213c !important;
  }
  
  .search-room{
      border: 1px solid #7a7573 !important;
  }
  
  .avatar-card{
    background: #0e0919 !important;
  }
  
  .active-avatar{
    border: 2px solid #9b1d3a !important;
  }
  
  .global-chat__loading-bar{
    background: #9e213c !important;
  }
  
  
  .global-chat{
    background: #010114 !important;
    border-top: 3px solid #9b1d3a !important;
  }
  
  .global-chat__toggle{
    background: #9b1d3a !important;
      border: 2px solid #9b1d3a !important;
  }
  
  .global-chat__send{
    background: #9e213c !important;
  }
  
  .emoji-button{
    background: #9e213c !important;
  }
  `
  var flash_theme = `.dialog,
  .room-view>.container {
    background-color: #3C312B
  }
  
  .room-view>.container>.teams .player-list-view .list {
    background-color: #27201d
  }
  
  .game-view>.bottom-section {
    background-color: #27201d
  }
  
  .stats-view {
    background-color: #27201d
  }
  
  .chatbox-view>.input input[type="text"] {
    color: #fff;
    background-color: #151211
  }
  
  .chatbox-view>.input input[type="text"]:focus {
    background-color: #302927
  }
  
  .dialog button,
  .room-view>.container button {
    background-color: #61534b;
    transition: .2s
  }
  
  .game-view>.bottom-section button {
    background-color: #61534b;
    transition: .2s
  }
  
  .game-view>.bottom-section button:hover {
    background-color: #423934
  }
  
  .dialog button:hover,
  .room-view>.container button:hover {
    background-color: #423934
  }
  
  .room-view button:hover {
    background-color: #423934
  }
  
  .dialog button:disabled,
  .room-view>.container button:disabled:hover {
    background-color: #3e3e3e
  }
  
  .dialog>h1,
  .room-view>.container>h1 {
    border-bottom-color: #7a7573
  }
  
  .active-room {
    color: #ffdb77 !important;
  }
  
  .room-view button[data-hook="start-btn"] {
    background-color: #3a9933;
    transition: .2s
  }
  
  .settings-view .tabs .selected {
    background-color: #937c73!important
  }
  
  .settings-view .section select {
    background-color: #0c544c
  }
  
  .dialog .file-btn label,
  .room-view>.container .file-btn label {
    background-color: #61534b
  }
  
  .dialog .file-btn label:hover,
  .room-view>.container .file-btn label:hover {
    background-color: #61534b
  }
  
  .dialog .label-input,
  .room-view>.container .label-input {
    background-color: #61534b
  }
  
  .dialog .file-btn label:hover,
  .room-view>.container .file-btn label:hover {
    background-color: #61534b
  }
  
  .current {
    background: #937c73!important
  }
  
  .music-item {
    background: #61534b!important
  }
  
  .music-delete {
    background: #4c423c!important
  }
  
  .settings-view .section select:hover {
    background-color: #61534b
  }
  
  .replay-controls-view button {
    background-color: #61534b
  }
  
  .replay-controls-view button:hover {
    background-color: #61534b
  }
  
  .url-button {
    background-color: #61534b!important
  }
  
  .url-button {
    background-color: #61534b!important
  }
  
  .search-room{
      border: 1px solid #7a7573 !important;
  }
  
  .avatar-card{
    background: #27201d !important;
  }
  
  .active-avatar{
    border: 2px solid #7a7573 !important;
  }
  
  
  .global-chat{
    background: #27201d !important;
    border-top: 3px solid #3C312B !important;
  }
  
  .global-chat__toggle{
    background: #3C312B !important;
      border: 2px solid #3C312B !important;
  }
  
  .global-chat__send{
    background: #61534b !important;
  }
  
  .emoji-button{
    background: #61534b !important;
  }
  `
  var strongRed_theme = `.dialog,
  .room-view>.container {
    background-color: #661a1a
  }
  
  .room-view>.container>.teams .player-list-view .list {
    background-color: #350d0d
  }
  
  .game-view>.bottom-section {
    background-color: #661a1a
  }
  
  .stats-view {
    background-color: #661a1a
  }
  
  .chatbox-view>.input input[type="text"] {
    background-color: #350d0d
  }
  
  .dialog select,
  .room-view>.container select {
    background-color: #350d0d
  }
  
  .chatbox-view>.input input[type="text"]:focus {
    border: 1px solid #b63030
  }
  
  .dialog button,
  .room-view>.container button {
    background-color: #b63030;
    transition: .2s
  }
  
  .game-view>.bottom-section button {
    background-color: #b63030;
    transition: .2s
  }
  
  .game-view>.bottom-section button:hover {
    background-color: #892727
  }
  
  .dialog button:hover,
  .room-view>.container button:hover {
    background-color: #892727
  }
  
  .room-view button:hover {
    background-color: #892727
  }
  
  .dialog>h1,
  .room-view>.container>h1 {
    border-bottom-color: #9b1d3a
  }
  
  .room-view button[data-hook="start-btn"] {
    background-color: #3a9933;
    transition: .2s
  }
  
  .settings-view .tabs .selected {
    background-color: #9b1d3a
  }
  
  .settings-view .section select {
    height: 25px;
    border: none;
    background-color: #8f233c;
    margin-left: 10px
  }
  
  .dialog .file-btn label,
  .room-view>.container .file-btn label {
    background-color: #8a2c42
  }
  
  .dialog .file-btn label:hover,
  .room-view>.container .file-btn label:hover {
    background-color: #881c35
  }
  
  .dialog .label-input,
  .room-view>.container .label-input {
    background-color: #8a2c42
  }
  
  .dialog .file-btn label:hover,
  .room-view>.container .file-btn label:hover {
    background-color: #7e1c29
  }
  
  .current {
    background: #ea3838 !important
  }
  
  .music-item {
    background: #943030 !important;
  }
  
  .active-room {
    color: #ccff00 !important;
    font-weight: 700
  }
  
  .room-view>.container>.teams .player-list-view.t-red button[data-hook="join-btn"] {
    color: #f69b9b
  }
  
  .music-delete {
    background: #981a1a !important;
  }
  
  .settings-view .section .inputrow:nth-child(odd){
    background-color: #4a1414 !important;
  }
  
  .room-view .player-list-item:hover{
    background-color: #431010 !important;
  }
  
  .roomlist-view>.dialog>.splitter>.list tbody tr:hover, .room-view.roomlist-view>.container>.splitter>.list tbody tr:hover{
    background-color: #431010 !important;
  }
  
  .settings-view .section select:hover {
    background-color: #810b26
  }
  
  .replay-controls-view button {
    background-color: #8d122f
  }
  
  .replay-controls-view button:hover {
    background-color: #850c28
  }
  
  .chatbox-view>.log p.notice {
    color: #e68a8a
  }
  
  .dialog button:disabled,
  .room-view>.container button:disabled:hover {
    background-color: #383838
  }
  
  .url-button {
    background-color: #b63030 !important;
  }
  
  .search-room{
      border: 1px solid #7a7573 !important;
  }
  
  .avatar-card{
    background: #350d0d !important;
  }
  
  .active-avatar{
    border: 2px solid #9b1d3a !important;
  }
  
  .global-chat__loading-bar{
    background: #9b1d3a !important;
  }
  
  
  .global-chat{
    background: #661a1a !important;
    border-top: 3px solid #9b1d3a !important;
  }
  
  .global-chat__toggle{
    background: #9b1d3a !important;
      border: 2px solid #9b1d3a !important;
  }
  
  .global-chat__send{
    background: #b63030 !important;
  }
  
  .emoji-button{
    background: #b63030 !important;
  }
  `
  var discord_theme = `.dialog,
  .room-view>.container {
    background-color: #2C2F33
  }
  
  .room-view>.container>.teams .player-list-view .list {
    background-color: #23272A
  }
  
  .game-view>.bottom-section {
    background-color: #23272A
  }
  
  .stats-view {
    background-color: #23272A
  }
  
  .chatbox-view>.input input[type="text"] {
    color: #fff;
    background-color: #1f2325
  }
  
  .chatbox-view>.input input[type="text"]:focus {
    background-color: #23272A
  }
  
  .dialog button,
  .room-view>.container button {
    background-color: #5165aa;
    transition: .2s
  }
  
  .game-view>.bottom-section button {
    background-color: #5165aa;
    transition: .2s
  }
  
  .game-view>.bottom-section button:hover {
    background-color: #99AAB5
  }
  
  .dialog button:hover,
  .room-view>.container button:hover {
    background-color: #99AAB5
  }
  
  .room-view button:hover {
    background-color: #99AAB5
  }
  
  .dialog button:disabled,
  .room-view>.container button:disabled:hover {
    background-color: #3e3e3e
  }
  
  .dialog>h1,
  .room-view>.container>h1 {
    border-bottom-color: #5165aa
  }
  
  .active-room {
    color: #567cff !important;
  }
  
  .room-view button[data-hook="start-btn"] {
    background-color: #3a9933;
    transition: .2s
  }
  
  .settings-view .tabs .selected {
    background-color: #4056a5!important
  }
  
  .settings-view .section select {
    background-color: #5165aa
  }
  
  .dialog .file-btn label,
  .room-view>.container .file-btn label {
    background-color: #5165aa
  }
  
  .dialog .file-btn label:hover,
  .room-view>.container .file-btn label:hover {
    background-color: #5165aa
  }
  
  .dialog .label-input,
  .room-view>.container .label-input {
    background-color: #5165aa
  }
  
  .dialog .file-btn label:hover,
  .room-view>.container .file-btn label:hover {
    background-color: #5165aa
  }
  
  .current {
    background: #4056a5!important
  }
  
  .music-item {
    background: #5165aa!important
  }
  
  .music-delete {
    background: #4056a5!important
  }
  
  .settings-view .section select:hover {
    background-color: #5165aa
  }
  
  .replay-controls-view button {
    background-color: #5165aa
  }
  
  .replay-controls-view button:hover {
    background-color: #5165aa
  }
  
  .url-button {
    background-color: #5165aa!important
  }
  
  .url-button {
    background-color: #5165aa!important
  }
  
  .search-room{
      border: 1px solid #5165aa !important;
  }
  
  .avatar-card{
    background: #23272A !important;
  }
  
  .active-avatar{
    border: 2px solid #5165aa !important;
  }
  
  .global-chat__loading-bar{
    background: #5165aa !important;
  }
  
  
  .global-chat{
    background: #23272A !important;
    border-top: 3px solid #5165aa !important;
  }
  
  .global-chat__toggle{
    background: #5165aa !important;
      border: 2px solid #5165aa !important;
  }
  
  .global-chat__send{
    background: #5165aa !important;
  }
  
  .emoji-button{
    background: #5165aa !important;
  }
  `

  
  
  
var degrade_theme = `.dialog,
  .room-view>.container {
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6);
  }
  
  .room-view>.container>.teams .player-list-view .list {
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6);
  }
  
  .game-view>.bottom-section {
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6);
  }
  
  .stats-view {
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6);
  }
  
  .chatbox-view>.input input[type="text"] {
    color: #fff;
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6);
  }
  
  .dialog button,
  .room-view>.container button {
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6);
    transition: .2s;
  }
  
  .dialog button:hover,
  .room-view>.container button:hover {
    background: linear-gradient(135deg, #052da6, #6508f6);
  }
  
  .settings-view .tabs .selected {
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6);
  }
  
  .replay-controls-view button {
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6);
  }
  
  .global-chat {
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6) !important;
    border-top: 3px solid #052da6 !important;
  }
  `;
 `.dialog,
  .room-view>.container {
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6);
  }
  
  .room-view>.container>.teams .player-list-view .list {
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6);
  }
  
  .game-view>.bottom-section {
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6);
  }
  
  .stats-view {
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6);
  }
  
  .chatbox-view>.input input[type="text"] {
    color: #fff;
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6);
  }
  
  .dialog button,
  .room-view>.container button {
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6);
    transition: .2s;
  }
  
  .dialog button:hover,
  .room-view>.container button:hover {
    background: linear-gradient(135deg, #052da6, #6508f6);
  }
  
  .settings-view .tabs .selected {
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6);
  }
  
  .replay-controls-view button {
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6);
  }
  
  .global-chat {
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6) !important;
    border-top: 3px solid #052da6 !important;
  }
  `



var degrade_theme = `.dialog,
  .room-view>.container {
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6);
  }
  
  .room-view>.container>.teams .player-list-view .list {
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6);
  }
  
  .game-view>.bottom-section {
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6);
  }
  
  .stats-view {
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6);
  }
  
  .chatbox-view>.input input[type="text"] {
    color: #fff;
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6);
  }
  
  .dialog button,
  .room-view>.container button {
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6);
    transition: .2s;
  }
  
  .dialog button:hover,
  .room-view>.container button:hover {
    background: linear-gradient(135deg, #052da6, #6508f6);
  }
  
  .settings-view .tabs .selected {
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6);
  }
  
  .replay-controls-view button {
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6);
  }
  
  .global-chat {
    background: linear-gradient(135deg, #0d0b7d, #052da6, #6508f6) !important;
    border-top: 3px solid #052da6 !important;
  }
  `;
 `.dialog,
  .room-view>.container {
    background: linear-gradient(135deg, #ff7e5f, #feb47b);
  }
  
  .room-view>.container>.teams .player-list-view .list {
    background: linear-gradient(135deg, #ff9a8b, #ff6a88, #ff99ac);
  }
  
  .game-view>.bottom-section {
    background: linear-gradient(135deg, #ff7e5f, #feb47b);
  }
  
  .stats-view {
    background: linear-gradient(135deg, #ff758c, #ff7eb3);
  }
  
  .chatbox-view>.input input[type="text"] {
    color: #fff;
    background: linear-gradient(135deg, #ff758c, #ff7eb3);
  }
  
  .dialog button,
  .room-view>.container button {
    background: linear-gradient(135deg, #ff758c, #ff7eb3);
    transition: .2s;
  }
  
  .dialog button:hover,
  .room-view>.container button:hover {
    background: linear-gradient(135deg, #ff6a88, #ff99ac);
  }
  
  .settings-view .tabs .selected {
    background: linear-gradient(135deg, #ff758c, #ff7eb3);
  }
  
  .replay-controls-view button {
    background: linear-gradient(135deg, #ff758c, #ff7eb3);
  }
  
  .global-chat {
    background: linear-gradient(135deg, #ff7e5f, #feb47b) !important;
    border-top: 3px solid #ff758c !important;
  }
  `

var boca_jrs_theme = `.dialog,
.room-view>.container {
  background: linear-gradient(135deg, #002f6c 85%, #ffcc00 15%);
}

.room-view>.container>.teams .player-list-view .list {
  background: linear-gradient(135deg, #001b44 80%, #ffcc00 20%);
}

.game-view>.bottom-section,
.stats-view {
  background-color: #001b44;
  color: #fff;
}

.chatbox-view>.input input[type="text"] {
  color: #fff;
  background: linear-gradient(135deg, #ffcc00, #002f6c);
}

.chatbox-view>.input input[type="text"]:focus {
  border: 1px solid #ff9800;
}

.dialog button,
.room-view>.container button,
.game-view>.bottom-section button {
  background-color: #ffcc00;
  color: #002f6c;
  transition: .2s;
}

.game-view>.bottom-section button:hover,
.dialog button:hover,
.room-view>.container button:hover,
.room-view button:hover {
  background-color: #ff9800;
  color: #001b44;
}

.dialog button:disabled,
.room-view>.container button:disabled:hover {
  background-color: #333333;
  color: #888;
}

.dialog>h1,
.room-view>.container>h1 {
  border-bottom-color: #ffcc00;
  color: #fff;
}

.active-room {
  color: #ffcc00 !important;
}

.room-view button[data-hook="start-btn"] {
  background-color: #ffcc00;
  color: #002f6c;
  transition: .2s;
}

.settings-view .tabs .selected {
  background-color: #002f6c;
  color: #fff;
}

.settings-view .section select {
  background: linear-gradient(135deg, #001b44 85%, #ffcc00 15%);
  color: #fff;
}

.dialog .file-btn label,
.room-view>.container .file-btn label {
  background-color: #ffcc00;
  color: #002f6c;
}

.dialog .file-btn label:hover,
.room-view>.container .file-btn label:hover {
  background-color: #ff9800;
  color: #001b44;
}

.dialog .label-input,
.room-view>.container .label-input {
  background-color: #002f6c;
  color: #fff;
}

.current,
.music-item {
  background: #ffcc00 !important;
  color: #002f6c;
}

.music-delete {
  background: #001b44 !important;
  color: #fff;
}

.settings-view .section select:hover {
  background-color: #002f6c;
}

.replay-controls-view button,
.replay-controls-view button:hover {
  background-color: #002f6c;
  color: #ffcc00;
}

.url-button,
.global-chat__send,
.emoji-button {
  background: #ffcc00 !important;
  color: #002f6c;
}

.search-room {
  border: 1px solid #ffcc00 !important;
}

.avatar-card {
  background: #002f6c !important;
  color: #fff;
}

.active-avatar {
  border: 2px solid #ffcc00 !important;
}

.global-chat__loading-bar {
  background: #ffcc00 !important;
}

.global-chat {
  background: linear-gradient(135deg, #001b44 85%, #ffcc00 15%) !important;
  border-top: 3px solid #ffcc00 !important;
  color: #fff;
}

.global-chat__toggle {
  background: #ffcc00 !important;
  border: 2px solid #ffcc00 !important;
  color: #002f6c;
}`;

var barcelona_fc_theme = `.dialog,
.room-view>.container {
  background: linear-gradient(135deg, #002366 80%, #a50044 20%);
}

.room-view>.container>.teams .player-list-view .list {
  background: linear-gradient(135deg, #a50044 75%, #002366 25%);
}

.game-view>.bottom-section,
.stats-view {
  background-color: #001c3d;
}

.chatbox-view>.input input[type="text"] {
  color: #fff;
  background: linear-gradient(135deg, #a50044, #002366);
}

.chatbox-view>.input input[type="text"]:focus {
  border: 1px solid #ffcb05;
}

.dialog button,
.room-view>.container button,
.game-view>.bottom-section button {
  background-color: #a50044;
  color: #fff;
  transition: .2s;
}

.game-view>.bottom-section button:hover,
.dialog button:hover,
.room-view>.container button:hover,
.room-view button:hover {
  background-color: #ffcb05;
  color: #000;
}

.dialog button:disabled,
.room-view>.container button:disabled:hover {
  background-color: #333333;
  color: #aaa;
}

.dialog>h1,
.room-view>.container>h1 {
  border-bottom-color: #ffcb05;
  color: #fff;
}

.active-room {
  color: #ffcb05 !important;
}

.room-view button[data-hook="start-btn"] {
  background-color: #ffcb05;
  color: #000;
  transition: .2s;
}

.settings-view .tabs .selected {
  background-color: #a50044;
  color: #fff;
}

.settings-view .section select {
  background: linear-gradient(135deg, #001c3d 85%, #ffcb05 15%);
  color: #fff;
}

.dialog .file-btn label,
.room-view>.container .file-btn label {
  background-color: #a50044;
  color: #fff;
}

.dialog .file-btn label:hover,
.room-view>.container .file-btn label:hover {
  background-color: #ffcb05;
  color: #000;
}

.dialog .label-input,
.room-view>.container .label-input {
  background-color: #001c3d;
  color: #fff;
}

.current,
.music-item {
  background: #a50044 !important;
  color: #fff;
}

.music-delete {
  background: #002366 !important;
  color: #fff;
}

.settings-view .section select:hover {
  background-color: #a50044;
}

.replay-controls-view button,
.replay-controls-view button:hover {
  background-color: #a50044;
  color: #fff;
}

.url-button,
.global-chat__send,
.emoji-button {
  background: #a50044 !important;
  color: #fff;
}

.search-room {
  border: 1px solid #ffcb05 !important;
}

.avatar-card {
  background: #002366 !important;
  color: #fff;
}

.active-avatar {
  border: 2px solid #ffcb05 !important;
}

.global-chat__loading-bar {
  background: #ffcb05 !important;
}

.global-chat {
  background: linear-gradient(135deg, #001c3d 80%, #a50044 20%) !important;
  border-top: 3px solid #ffcb05 !important;
  color: #fff;
}

.global-chat__toggle {
  background: #a50044 !important;
  border: 2px solid #ffcb05 !important;
  color: #fff;
}`;


var penarol_theme = `.dialog,
.room-view>.container {
  background: linear-gradient(135deg, #000000 85%, #f3b402 15%);
}


.room-view>.container>.teams .player-list-view .list {
  background: linear-gradient(135deg, #1a1a18 80%, #ffbd0f 20%);
}

.game-view>.bottom-section,
.stats-view {
  background-color: #000000; /* Negro Peñarol */
}

.chatbox-view>.input input[type="text"] {
  color: #000;
  background: linear-gradient(135deg, #faa818, #000000); /* Degradado Peñarol */
}

.chatbox-view>.input input[type="text"]:focus {
  border: 1px solid #ea9806; /* Amarillo vibrante Peñarol */
}

.dialog button,
.room-view>.container button,
.game-view>.bottom-section button {
  background-color: #ea9806; /* Amarillo Peñarol */
  transition: .2s;
}

.game-view>.bottom-section button:hover,
.dialog button:hover,
.room-view>.container button:hover,
.room-view button:hover {
  background-color: #000000; /* Negro Peñarol */
}

.dialog button:disabled,
.room-view>.container button:disabled:hover {
  background-color: #1a1a1a; /* Negro alternativo Peñarol */
}

.dialog>h1,
.room-view>.container>h1 {
  border-bottom-color: #ea9806;
}

.active-room {
  color: #ea9806 !important;
}

.room-view button[data-hook="start-btn"] {
  background-color: #ea9806;
  transition: .2s;
}

.settings-view .tabs .selected {
  background-color: #000000;
}

.settings-view .section select {
  background: linear-gradient(135deg, #1a1a18 85%, #ffce10 15%)
}

.dialog .file-btn label,
.room-view>.container .file-btn label {
  background-color: #ea9806;
}

.dialog .file-btn label:hover,
.room-view>.container .file-btn label:hover {
  background-color: #000000;
}

.dialog .label-input,
.room-view>.container .label-input {
  background-color: #000000;
}

.current,
.music-item {
  background: #ea9806 !important;
}

.music-delete {
  background: #000000 !important;
}

.settings-view .section select:hover {
  background-color: #000000;
}

.replay-controls-view button,
.replay-controls-view button:hover {
  background-color: #000000;
}

.url-button,
.global-chat__send,
.emoji-button {
  background: #ea9806 !important;
}

.search-room {
  border: 1px solid #ea9806 !important;
}

.avatar-card {
  background: #000000 !important;
}

.active-avatar {
  border: 2px solid #ea9806 !important;
}

.global-chat__loading-bar {
  background: #ea9806 !important;
}

.global-chat {
  background: linear-gradient(135deg, #1a1a18 85%, #ffbd0f 15%) !important;
  border-top: 3px solid #ffbd0f !important;
}

.global-chat__toggle {
  background: #ea9806 !important;
  border: 2px solid #ea9806 !important;
}`;


var nacional_theme = `.dialog,
.room-view>.container {
  background: linear-gradient(135deg, #003362 85%, #ffffff 15%);
}


.room-view>.container>.teams .player-list-view .list {
  background: linear-gradient(135deg, #001b5d 80%, #cd1a2d 20%);
}

.game-view>.bottom-section,
.stats-view {
  background-color: #002f87; /* Negro Peñarol */
}

.chatbox-view>.input input[type="text"] {
  color: #000;
  background: linear-gradient(135deg, #faa818, #000000); /* Degradado Peñarol */
}

.chatbox-view>.input input[type="text"]:focus {
  border: 1px solid #c00c30; /* Amarillo vibrante Peñarol */
}

.dialog button,
.room-view>.container button,
.game-view>.bottom-section button {
  background-color: #c00c30; /* Amarillo Peñarol */
  transition: .2s;
}

.game-view>.bottom-section button:hover,
.dialog button:hover,
.room-view>.container button:hover,
.room-view button:hover {
  background-color: #002f87; /* Negro Peñarol */
}

.dialog button:disabled,
.room-view>.container button:disabled:hover {
  background-color: #1a1a1a; /* Negro alternativo Peñarol */
}

.dialog>h1,
.room-view>.container>h1 {
  border-bottom-color: #c00c30;
}

.active-room {
  color: #c00c30 !important;
}

.room-view button[data-hook="start-btn"] {
  background-color: #c00c30;
  transition: .2s;
}

.settings-view .tabs .selected {
  background-color: #002f87;
}

.settings-view .section select {
  background: linear-gradient(135deg, #1a1a18 85%, #ffce10 15%)
}

.dialog .file-btn label,
.room-view>.container .file-btn label {
  background-color: #c00c30;
}

.dialog .file-btn label:hover,
.room-view>.container .file-btn label:hover {
  background-color: #002f87;
}

.dialog .label-input,
.room-view>.container .label-input {
  background-color: #002f87;
}

.current,
.music-item {
  background: #c00c30 !important;
}

.music-delete {
  background: #002f87 !important;
}

.settings-view .section select:hover {
  background-color: #002f87;
}

.replay-controls-view button,
.replay-controls-view button:hover {
  background-color: #002f87;
}

.url-button,
.global-chat__send,
.emoji-button {
  background: #c00c30 !important;
}

.search-room {
  border: 1px solid #c00c30 !important;
}

.avatar-card {
  background: #002f87 !important;
}

.active-avatar {
  border: 2px solid #c00c30 !important;
}

.global-chat__loading-bar {
  background: #c00c30 !important;
}

.global-chat {
  background: linear-gradient(135deg, #1a1a18 85%, #ffbd0f 15%) !important;
  border-top: 3px solid #ffbd0f !important;
}

.global-chat__toggle {
  background: #c00c30 !important;
  border: 2px solid #c00c30 !important;
}`;


var river_theme = `.dialog,
.room-view>.container {
  background: linear-gradient(135deg, #8b0000 80%, #ffffff 20%);
}

.room-view>.container>.teams .player-list-view .list {
  background: linear-gradient(135deg, #1a1a1a 80%, #c00c30 20%);
}

.game-view>.bottom-section,
.stats-view {
  background-color: #1a1a1a;
}

.chatbox-view>.input input[type="text"] {
  color: #fff;
  background: linear-gradient(135deg, #c00c30, #000000);
}

.chatbox-view>.input input[type="text"]:focus {
  border: 1px solid #ff4d4d;
}

.dialog button,
.room-view>.container button,
.game-view>.bottom-section button {
  background-color: #c00c30;
  color: #fff;
  transition: .2s;
}

.game-view>.bottom-section button:hover,
.dialog button:hover,
.room-view>.container button:hover,
.room-view button:hover {
  background-color: #8b0000;
}

.dialog button:disabled,
.room-view>.container button:disabled:hover {
  background-color: #333333;
}

.dialog>h1,
.room-view>.container>h1 {
  border-bottom-color: #c00c30;
  color: #fff;
}

.active-room {
  color: #ff4d4d !important;
}

.room-view button[data-hook="start-btn"] {
  background-color: #c00c30;
  transition: .2s;
}

.settings-view .tabs .selected {
  background-color: #8b0000;
  color: #fff;
}

.settings-view .section select {
  background: linear-gradient(135deg, #1a1a1a 85%, #c00c30 15%);
  color: #fff;
}

.dialog .file-btn label,
.room-view>.container .file-btn label {
  background-color: #c00c30;
  color: #fff;
}

.dialog .file-btn label:hover,
.room-view>.container .file-btn label:hover {
  background-color: #8b0000;
}

.dialog .label-input,
.room-view>.container .label-input {
  background-color: #1a1a1a;
  color: #fff;
}

.current,
.music-item {
  background: #c00c30 !important;
  color: #fff;
}

.music-delete {
  background: #1a1a1a !important;
}

.settings-view .section select:hover {
  background-color: #8b0000;
}

.replay-controls-view button,
.replay-controls-view button:hover {
  background-color: #8b0000;
  color: #fff;
}

.url-button,
.global-chat__send,
.emoji-button {
  background: #c00c30 !important;
  color: #fff;
}

.search-room {
  border: 1px solid #ff4d4d !important;
}

.avatar-card {
  background: #1a1a1a !important;
  color: #fff;
}

.active-avatar {
  border: 2px solid #c00c30 !important;
}

.global-chat__loading-bar {
  background: #ff4d4d !important;
}

.global-chat {
  background: linear-gradient(135deg, #1a1a1a 80%, #c00c30 20%) !important;
  border-top: 3px solid #ff4d4d !important;
  color: #fff;
}

.global-chat__toggle {
  background: #c00c30 !important;
  border: 2px solid #c00c30 !important;
  color: #fff;
}`;


var colocolino_theme = `.dialog,
.room-view>.container {
  background: linear-gradient(135deg, #000000 85%, #ffffff 15%);
  color: #ffffff;
}

.room-view>.container>.teams .player-list-view .list {
  background: linear-gradient(135deg, #1c1c1c 80%, #e6e6e6 20%);
  color: #ffffff;
}

.game-view>.bottom-section,
.stats-view {
  background-color: #0d0d0d;
  color: #ffffff;
}

.chatbox-view>.input input[type="text"] {
  color: #fff;
  background: linear-gradient(135deg, #262626, #000000);
}

.chatbox-view>.input input[type="text"]:focus {
  border: 1px solid #d32f2f;
}

.dialog button,
.room-view>.container button,
.game-view>.bottom-section button {
  background-color: #ffffff;
  color: #000000;
  transition: .2s;
}

.game-view>.bottom-section button:hover,
.dialog button:hover,
.room-view>.container button:hover,
.room-view button:hover {
  background-color: #d32f2f;
  color: #ffffff;
}

.dialog button:disabled,
.room-view>.container button:disabled:hover {
  background-color: #4d4d4d;
  color: #cccccc;
}

.dialog>h1,
.room-view>.container>h1 {
  border-bottom-color: #ffffff;
  color: #ffffff;
}

.active-room {
  color: #ffffff !important;
  font-weight: bold;
}

.room-view button[data-hook="start-btn"] {
  background-color: #ffffff;
  color: #000000;
  transition: .2s;
}

.settings-view .tabs .selected {
  background-color: #d32f2f;
  color: #ffffff;
}

.settings-view .section select {
  background: linear-gradient(135deg, #000000 85%, #dcdcdc 15%);
  color: #ffffff;
}

.dialog .file-btn label,
.room-view>.container .file-btn label {
  background-color: #ffffff;
  color: #000000;
}

.dialog .file-btn label:hover,
.room-view>.container .file-btn label:hover {
  background-color: #d32f2f;
  color: #ffffff;
}

.dialog .label-input,
.room-view>.container .label-input {
  background-color: #1c1c1c;
  color: #ffffff;
}

.current,
.music-item {
  background: #ffffff !important;
  color: #000000;
}

.music-delete {
  background: #d32f2f !important;
  color: #ffffff;
}

.settings-view .section select:hover {
  background-color: #d32f2f;
}

.replay-controls-view button,
.replay-controls-view button:hover {
  background-color: #ffffff;
  color: #000000;
}

.url-button,
.global-chat__send,
.emoji-button {
  background: #d32f2f !important;
  color: #ffffff;
}

.search-room {
  border: 1px solid #ffffff !important;
}

.avatar-card {
  background: #1c1c1c !important;
  color: #ffffff;
}

.active-avatar {
  border: 2px solid #ffffff !important;
}

.global-chat__loading-bar {
  background: #d32f2f !important;
}

.global-chat {
  background: linear-gradient(135deg, #000000 80%, #ffffff 20%) !important;
  border-top: 3px solid #d32f2f !important;
  color: #ffffff;
}

.global-chat__toggle {
  background: #d32f2f !important;
  border: 2px solid #ffffff !important;
  color: #ffffff;
}`;



var realmadrid_theme = `.dialog,
.room-view>.container {
  background: linear-gradient(135deg, #0f0f0f 80%, #d4af37 20%);
  color: #ffffff;
}

.room-view>.container>.teams .player-list-view .list {
  background: linear-gradient(135deg, #1a1a1a 80%, #5c2d91 20%);
  color: #ffffff;
  border: 1px solid #d4af37;
}

.game-view>.bottom-section,
.stats-view {
  background-color: #121212;
  color: #f0f0f0;
}

.chatbox-view>.input input[type="text"] {
  color: #fff;
  background: linear-gradient(135deg, #1c1c1c, #000000);
}

.chatbox-view>.input input[type="text"]:focus {
  border: 1px solid #d4af37;
}

.dialog button,
.room-view>.container button,
.game-view>.bottom-section button {
  background-color: #d4af37;
  color: #0f0f0f;
  font-weight: bold;
  transition: .2s;
}

.dialog button:hover,
.room-view>.container button:hover,
.room-view button:hover,
.game-view>.bottom-section button:hover {
  background-color: #5c2d91;
  color: #ffffff;
}

.dialog button:disabled,
.room-view>.container button:disabled:hover {
  background-color: #444;
  color: #999;
}

.dialog>h1,
.room-view>.container>h1 {
  border-bottom: 2px solid #d4af37;
  color: #ffffff;
  text-shadow: 1px 1px 2px #5c2d91;
}

.active-room {
  color: #d4af37 !important;
}

.room-view button[data-hook="start-btn"] {
  background-color: #d4af37;
  color: #0f0f0f;
  transition: .2s;
}

.settings-view .tabs .selected {
  background-color: #0f0f0f;
  color: #d4af37;
  border-bottom: 2px solid #5c2d91;
}

.settings-view .section select {
  background: linear-gradient(135deg, #1c1c1c 85%, #d4af37 15%);
  color: #ffffff;
}

.dialog .file-btn label,
.room-view>.container .file-btn label {
  background-color: #d4af37;
  color: #0f0f0f;
  font-weight: bold;
}

.dialog .file-btn label:hover,
.room-view>.container .file-btn label:hover {
  background-color: #5c2d91;
  color: #ffffff;
}

.dialog .label-input,
.room-view>.container .label-input {
  background-color: #1a1a1a;
  color: #ffffff;
}

.current,
.music-item {
  background: #d4af37 !important;
  color: #0f0f0f;
  font-weight: bold;
}

.music-delete {
  background: #5c2d91 !important;
  color: #ffffff;
}

.settings-view .section select:hover {
  background-color: #2a2a2a;
}

.replay-controls-view button,
.replay-controls-view button:hover {
  background-color: #5c2d91;
  color: #ffffff;
}

.url-button,
.global-chat__send,
.emoji-button {
  background: #d4af37 !important;
  color: #0f0f0f;
}

.search-room {
  border: 1px solid #d4af37 !important;
}

.avatar-card {
  background: #1a1a1a !important;
  color: #ffffff;
  border: 1px solid #d4af37;
}

.active-avatar {
  border: 2px solid #5c2d91 !important;
}

.global-chat__loading-bar {
  background: #d4af37 !important;
}

.global-chat {
  background: linear-gradient(135deg, #0f0f0f 85%, #5c2d91 15%) !important;
  border-top: 3px solid #d4af37 !important;
  color: #ffffff;
}

.global-chat__toggle {
  background: #d4af37 !important;
  border: 2px solid #d4af37 !important;
  color: #0f0f0f;
}`;

var seleccion_argentina_theme = `.dialog,
.room-view>.container {
  background: linear-gradient(
    135deg,
    #042240 0%, 
    #042240 80%,         
    #98cef0 80%,         
    #98cef0 85%,         
    #ffffff 85%,         
    #ffffff 90%,         
    #98cef0 90%,         
    #98cef0 95%,         
    #042240 95%,         
    #042240 100%
  );
  color: #ffffff;
}

.room-view>.container>.teams .player-list-view .list {
  background: linear-gradient(135deg, #042240 70%, #ba9f6c 30%);
  color: #ffffff;
}

.game-view>.bottom-section,
.stats-view {
  background-color: #042240;
  color: #ffffff;
}

.chatbox-view>.input input[type="text"] {
  color: #ffffff;
  background: linear-gradient(135deg, #ffffff, #98cef0);
}

.chatbox-view>.input input[type="text"]:focus {
  border: 1px solid #ba9f6c;
}

.dialog button,
.room-view>.container button,
.game-view>.bottom-section button {
  background-color: #ba9f6c;
  color: #ffffff;
  transition: .2s;
}

.dialog button:hover,
.room-view>.container button:hover,
.game-view>.bottom-section button:hover {
  background-color: #98cef0;
  color: #042240;
}

.dialog button:disabled,
.room-view>.container button:disabled:hover {
  background-color: #333333;
  color: #888;
}

.dialog>h1,
.room-view>.container>h1 {
  border-bottom-color: #ba9f6c;
  color: #ffffff;
}

.active-room {
  color: #ba9f6c !important;
}

.settings-view .tabs .selected {
  background-color: #042240;
  color: #ffffff;
}

.settings-view .section select {
  background: linear-gradient(135deg, #042240 85%, #98cef0 15%);
  color: #ffffff;
}

.dialog .file-btn label,
.room-view>.container .file-btn label {
  background-color: #ba9f6c;
  color: #ffffff;
}

.dialog .file-btn label:hover,
.room-view>.container .file-btn label:hover {
  background-color: #98cef0;
  color: #042240;
}

.dialog .label-input,
.room-view>.container .label-input {
  background-color: #042240;
  color: #ffffff;
}

.current,
.music-item {
  background: #ba9f6c !important;
  color: #042240;
}

.music-delete {
  background: #042240 !important;
  color: #ffffff;
}

.settings-view .section select:hover {
  background-color: #98cef0;
  color: #042240;
}

.replay-controls-view button,
.replay-controls-view button:hover {
  background-color: #042240;
  color: #ba9f6c;
}

.url-button,
.global-chat__send,
.emoji-button {
  background: #ba9f6c !important;
  color: #042240;
}

.search-room {
  border: 1px solid #ba9f6c !important;
}

.avatar-card {
  background: #042240 !important;
  color: #ffffff;
}

.active-avatar {
  border: 2px solid #ba9f6c !important;
}

.global-chat__loading-bar {
  background: #ba9f6c !important;
}

.global-chat {
  background: linear-gradient(135deg, #042240 90%, #98cef0 10%) !important;
  border-top: 3px solid #ba9f6c !important;
  color: #ffffff;
}

.global-chat__toggle {
  background: #ba9f6c !important;
  border: 2px solid #ba9f6c !important;
  color: #042240;
}
`;



var talleres_theme = `
/* Tema FORMATO SELECCIÓN ARGENTINA — SOLO CAMBIAN COLORES */
/* Paleta: Azul #04285a (franjas), Blanco #ffffff, Gris #b3b1b2, Botones #7f1734 */

.dialog,
.room-view>.container {
  background: linear-gradient(
    135deg,
    #04285a 0%,
    #04285a 80%,
    #ffffff 80%,
    #ffffff 85%,
    #04285a 85%,
    #04285a 90%,
    #ffffff 90%,
    #ffffff 95%,
    #04285a 95%,
    #04285a 100%
  );
  color: #ffffff;
}

.room-view>.container>.teams .player-list-view .list {
  background: linear-gradient(135deg, #04285a 70%, #b3b1b2 30%);
  color: #ffffff;
}

game-view>.bottom-section,
stats-view {
  background-color: #04285a;
  color: #ffffff;
}

.chatbox-view>.input input[type="text"] {
  color: #ffffff;
  background: linear-gradient(135deg, #ffffff, #b3b1b2);
}

.chatbox-view>.input input[type="text"]:focus {
  border: 1px solid #7f1734;
}

.dialog button,
.room-view>.container button,
.game-view>.bottom-section button {
  background-color: #7f1734;
  color: #ffffff;
  transition: .2s;
}

.dialog button:hover,
.room-view>.container button:hover,
.game-view>.bottom-section button:hover {
  background-color: #b3b1b2;
  color: #04285a;
}

.dialog button:disabled,
.room-view>.container button:disabled:hover {
  background-color: #333333;
  color: #888;
}

.dialog>h1,
.room-view>.container>h1 {
  border-bottom-color: #7f1734;
  color: #ffffff;
}

.active-room {
  color: #7f1734 !important;
}

.settings-view .tabs .selected {
  background-color: #04285a;
  color: #ffffff;
}

.settings-view .section select {
  background: linear-gradient(135deg, #04285a 85%, #b3b1b2 15%);
  color: #ffffff;
}

.dialog .file-btn label,
.room-view>.container .file-btn label {
  background-color: #7f1734;
  color: #ffffff;
}

.dialog .file-btn label:hover,
.room-view>.container .file-btn label:hover {
  background-color: #b3b1b2;
  color: #04285a;
}

.dialog .label-input,
.room-view>.container .label-input {
  background-color: #04285a;
  color: #ffffff;
}

.current,
.music-item {
  background: #7f1734 !important;
  color: #ffffff;
}

.music-delete {
  background: #04285a !important;
  color: #ffffff;
}

.replay-controls-view button,
.replay-controls-view button:hover {
  background-color: #04285a;
  color: #7f1734;
}

.url-button,
.global-chat__send,
.emoji-button {
  background: #7f1734 !important;
  color: #ffffff;
}

.search-room {
  border: 1px solid #7f1734 !important;
}

.avatar-card {
  background: #04285a !important;
  color: #ffffff;
}

.active-avatar {
  border: 2px solid #7f1734 !important;
}

.global-chat__loading-bar {
  background: #7f1734 !important;
}

.global-chat {
  background: linear-gradient(135deg, #04285a 90%, #b3b1b2 10%) !important;
  border-top: 3px solid #7f1734 !important;
  color: #ffffff;
}

.global-chat__toggle {
  background: #7f1734 !important;
  border: 2px solid #7f1734 !important;
  color: #ffffff;
}
`;


var millonarios_theme = `
/* Tema OFICIAL 100% AURA MILLONARIOS FC - Elegancia pura */
 
.dialog,
.room-view>.container {
  background: linear-gradient(
    135deg,
    #00255c 0%,
    #00255c 80%,
    #003087 80%,
    #003087 85%,
    #ffffff 85%,
    #ffffff 90%,
    #003087 90%,
    #003087 95%,
    #00255c 95%,
    #00255c 100%
  );
  color: #ffffff;
}

.room-view>.container>.teams .player-list-view .list {
  background: linear-gradient(135deg, #00255c 70%, #003087 30%);
  color: #ffffff;
}

game-view>.bottom-section,
stats-view {
  background-color: #00255c;
  color: #ffffff;
}

.chatbox-view>.input input[type="text"] {
  color: #ffffff;
  background: linear-gradient(135deg, #ffffff, #003087);
}

.chatbox-view>.input input[type="text"]:focus {
  border: 1px solid #ffffff;
}

.dialog button,
.room-view>.container button,
.game-view>.bottom-section button {
  background-color: #003087;
  color: #ffffff;
  transition: .2s;
}

.dialog button:hover,
.room-view>.container button:hover,
.game-view>.bottom-section button:hover {
  background-color: #ffffff;
  color: #00255c;
}

.dialog button:disabled,
.room-view>.container button:disabled:hover {
  background-color: #333333;
  color: #888;
}

.dialog>h1,
.room-view>.container>h1 {
  border-bottom-color: #ffffff;
  color: #ffffff;
}

.active-room {
  color: #ffffff !important;
}

.settings-view .tabs .selected {
  background-color: #00255c;
  color: #ffffff;
}

.settings-view .section select {
  background: linear-gradient(135deg, #00255c 85%, #003087 15%);
  color: #ffffff;
}

.dialog .file-btn label,
.room-view>.container .file-btn label {
  background-color: #003087;
  color: #ffffff;
}

.dialog .file-btn label:hover,
.room-view>.container .file-btn label:hover {
  background-color: #ffffff;
  color: #00255c;
}

.dialog .label-input,
.room-view>.container .label-input {
  background-color: #00255c;
  color: #ffffff;
}

.current,
.music-item {
  background: #003087 !important;
  color: #ffffff;
}

.music-delete {
  background: #00255c !important;
  color: #ffffff;
}

.replay-controls-view button,
.replay-controls-view button:hover {
  background-color: #00255c;
  color: #ffffff;
}

.url-button,
.global-chat__send,
.emoji-button {
  background: #003087 !important;
  color: #ffffff;
}

.search-room {
  border: 1px solid #ffffff !important;
}

.avatar-card {
  background: #00255c !important;
  color: #ffffff;
}

.active-avatar {
  border: 2px solid #ffffff !important;
}

.global-chat__loading-bar {
  background: #ffffff !important;
}

.global-chat {
  background: linear-gradient(135deg, #00255c 90%, #003087 10%) !important;
  border-top: 3px solid #ffffff !important;
  color: #ffffff;
}

.global-chat__toggle {
  background: #003087 !important;
  border: 2px solid #ffffff !important;
  color: #ffffff;
}
`;





var nueva_chicago_theme = `.dialog,
.room-view>.container {
  background: linear-gradient(135deg, #000000 80%, #0B3B0B 20%);
  color: #F0F0F0;
}

.room-view>.container>.teams .player-list-view .list {
  background: linear-gradient(135deg, #0B3B0B 75%, #2ECC40 25%);
  color: #F0F0F0;
  border: 1px solid #2ECC40;
}

.game-view>.bottom-section,
.stats-view {
  background-color: #000000;
  color: #2ECC40;
}

.chatbox-view>.input input[type="text"] {
  color: #F0F0F0;
  background: linear-gradient(135deg, #0B3B0B, #000000);
  border: 1px solid #2ECC40;
}

.chatbox-view>.input input[type="text"]:focus {
  border: 1px solid #2ECC40;
}

.dialog button,
.room-view>.container button,
.game-view>.bottom-section button {
  background-color: #2ECC40;
  color: #000000;
  font-weight: bold;
  transition: .2s;
}

.dialog button:hover,
.room-view>.container button:hover,
.room-view button:hover,
.game-view>.bottom-section button:hover {
  background-color: #0B3B0B;
  color: #2ECC40;
}

.dialog button:disabled,
.room-view>.container button:disabled:hover {
  background-color: #1a1a1a;
  color: #555555;
}

.dialog>h1,
.room-view>.container>h1 {
  border-bottom: 2px solid #2ECC40;
  color: #F0F0F0;
}

.active-room {
  color: #2ECC40 !important;
}

.room-view button[data-hook="start-btn"] {
  background-color: #2ECC40;
  color: #000000;
  transition: .2s;
}

.settings-view .tabs .selected {
  background-color: #0B3B0B;
  color: #2ECC40;
  border-bottom: 2px solid #2ECC40;
}

.settings-view .section select {
  background: linear-gradient(135deg, #000000 85%, #2ECC40 15%);
  color: #F0F0F0;
}

.dialog .file-btn label,
.room-view>.container .file-btn label {
  background-color: #2ECC40;
  color: #000000;
  font-weight: bold;
}

.dialog .file-btn label:hover,
.room-view>.container .file-btn label:hover {
  background-color: #0B3B0B;
  color: #2ECC40;
}

.dialog .label-input,
.room-view>.container .label-input {
  background-color: #000000;
  color: #F0F0F0;
}

.current,
.music-item {
  background: #2ECC40 !important;
  color: #000000;
  font-weight: bold;
}

.music-delete {
  background: #0B3B0B !important;
  color: #2ECC40;
}

.settings-view .section select:hover {
  background-color: #144214;
}

.replay-controls-view button,
.replay-controls-view button:hover {
  background-color: #2ECC40;
  color: #000000;
}

.url-button,
.global-chat__send,
.emoji-button {
  background: #2ECC40 !important;
  color: #000000;
}

.search-room {
  border: 1px solid #2ECC40 !important;
}

.avatar-card {
  background: #000000 !important;
  color: #F0F0F0;
  border: 1px solid #2ECC40;
}

.active-avatar {
  border: 2px solid #2ECC40 !important;
}

.global-chat__loading-bar {
  background: #2ECC40 !important;
}

.global-chat {
  background: linear-gradient(135deg, #000000 85%, #0B3B0B 15%) !important;
  border-top: 3px solid #2ECC40 !important;
  color: #F0F0F0;
}

.global-chat__toggle {
  background: #2ECC40 !important;
  border: 2px solid #0B3B0B !important;
  color: #000000;
}`;

var independiente_theme = `.dialog,
.room-view>.container {
  background: linear-gradient(
    135deg,
    #8E1116 0%,     /* Secundario */
    #8E1116 55%,
    #EC1C24 55%,    /* Principal - Rojo vibrante */
    #EC1C24 70%,
    #FFFFFF 70%,    /* Rojo claro suave (mantengo para que quede fachero) */
    #FFFFFF 88%,
    #EC1C24 88%,
    #EC1C24 100%
  );
  color: #FFFFFF;
}

/* Lista de jugadores */
.room-view>.container>.teams .player-list-view .list {
  background: linear-gradient(135deg, #8E1116 65%, #EC1C24 35%);
  color: #FFFFFF;
}

/* Secciones inferiores y stats */
.game-view>.bottom-section,
.stats-view {
  background-color: #8E1116;
  color: #FFFFFF;
}

/* Input del chat */
.chatbox-view>.input input[type="text"] {
  color: #FFFFFF;
  background: linear-gradient(135deg, #1D1D1D, #8E1116);
}

.chatbox-view>.input input[type="text"]:focus {
  border: 2px solid #EC1C24;
}

/* Botones principales */
.dialog button,
.room-view>.container button,
.game-view>.bottom-section button {
  background-color: #EC1C24;
  color: #FFFFFF;
  transition: .2s;
}

.dialog button:hover,
.room-view>.container button:hover,
.game-view>.bottom-section button:hover {
  background-color: #8E1116;
  color: #FFFFFF;
}

.dialog button:disabled,
.room-view>.container button:disabled:hover {
  background-color: #1D1D1D;
  color: #888;
}

/* Títulos */
.dialog>h1,
.room-view>.container>h1 {
  border-bottom-color: #EC1C24;
  color: #FFFFFF;
}

.active-room {
  color: #EC1C24 !important;
}

/* Settings */
.settings-view .tabs .selected {
  background-color: #8E1116;
  color: #FFFFFF;
}

.settings-view .section select {
  background: linear-gradient(135deg, #1D1D1D 85%, #EC1C24 15%);
  color: #FFFFFF;
}

.dialog .file-btn label,
.room-view>.container .file-btn label {
  background-color: #EC1C24;
  color: #FFFFFF;
}

.dialog .file-btn label:hover,
.room-view>.container .file-btn label:hover {
  background-color: #8E1116;
  color: #FFFFFF;
}

.dialog .label-input,
.room-view>.container .label-input {
  background-color: #1D1D1D;
  color: #FFFFFF;
}

.current,
.music-item {
  background: #EC1C24 !important;
  color: #FFFFFF;
}

.music-delete {
  background: #8E1116 !important;
  color: #FFFFFF;
}

.settings-view .section select:hover {
  background-color: #EC1C24;
  color: #FFFFFF;
}

.replay-controls-view button,
.replay-controls-view button:hover {
  background-color: #1D1D1D;
  color: #EC1C24;
}

.url-button,
.global-chat__send,
.emoji-button {
  background: #EC1C24 !important;
  color: #FFFFFF;
}

.search-room {
  border: 1px solid #EC1C24 !important;
}

.avatar-card {
  background: #1D1D1D !important;
  color: #FFFFFF;
}

.active-avatar {
  border: 2px solid #EC1C24 !important;
}

.global-chat__loading-bar {
  background: #EC1C24 !important;
}

.global-chat {
  background: linear-gradient(135deg, #8E1116 90%, #EC1C24 10%) !important;
  border-top: 3px solid #EC1C24 !important;
  color: #FFFFFF;
}

.global-chat__toggle {
  background: #EC1C24 !important;
  border: 2px solid #EC1C24 !important;
  color: #FFFFFF;
}
`;


var gimnasia_lp_theme = `.dialog,
.room-view>.container {
  background: linear-gradient(
    135deg,
    #001e4c 0%,        /* Azul oscuro */
    #001e4c 75%,       
    #c0c0c0 75%,       /* Blanco */ 
    #c0c0c0 80%,        
    #ffffff 80%,       /* Plateado */ 
    #ffffff 85%,        
    #001e4c 85%,       
    #001e4c 100%
  );
  color: #ffffff;
}

.room-view>.container>.teams .player-list-view .list {
  background: linear-gradient(135deg, #001e4c 60%, #c0c0c0 40%);
  color: #ffffff;
}

.game-view>.bottom-section,
.stats-view {
  background-color: #001e4c;
  color: #ffffff;
}

.chatbox-view>.input input[type="text"] {
  color: #001e4c;
  background: linear-gradient(135deg, #ffffff, #c0c0c0);
}

.chatbox-view>.input input[type="text"]:focus {
  border: 1px solid #c0c0c0;
}

.dialog button,
.room-view>.container button,
.game-view>.bottom-section button {
  background-color: #c0c0c0;
  color: #001e4c;
  transition: .2s;
}

.dialog button:hover,
.room-view>.container button:hover,
.game-view>.bottom-section button:hover {
  background-color: #ffffff;
  color: #001e4c;
}

.dialog button:disabled,
.room-view>.container button:disabled:hover {
  background-color: #333333;
  color: #888;
}

.dialog>h1,
.room-view>.container>h1 {
  border-bottom-color: #c0c0c0;
  color: #ffffff;
}

.active-room {
  color: #c0c0c0 !important;
}

.settings-view .tabs .selected {
  background-color: #001e4c;
  color: #ffffff;
}

.settings-view .section select {
  background: linear-gradient(135deg, #001e4c 90%, #c0c0c0 10%);
  color: #ffffff;
}

.dialog .file-btn label,
.room-view>.container .file-btn label {
  background-color: #c0c0c0;
  color: #001e4c;
}

.dialog .file-btn label:hover,
.room-view>.container .file-btn label:hover {
  background-color: #ffffff;
  color: #001e4c;
}

.dialog .label-input,
.room-view>.container .label-input {
  background-color: #001e4c;
  color: #ffffff;
}

.current,
.music-item {
  background: #c0c0c0 !important;
  color: #001e4c;
}

.music-delete {
  background: #001e4c !important;
  color: #ffffff;
}

.settings-view .section select:hover {
  background-color: #c0c0c0;
  color: #001e4c;
}

.replay-controls-view button,
.replay-controls-view button:hover {
  background-color: #001e4c;
  color: #c0c0c0;
}

.url-button,
.global-chat__send,
.emoji-button {
  background: #c0c0c0 !important;
  color: #001e4c;
}

.search-room {
  border: 1px solid #c0c0c0 !important;
}

.avatar-card {
  background: #001e4c !important;
  color: #ffffff;
}

.active-avatar {
  border: 2px solid #c0c0c0 !important;
}

.global-chat__loading-bar {
  background: #c0c0c0 !important;
}

.global-chat {
  background: linear-gradient(135deg, #001e4c 85%, #c0c0c0 15%) !important;
  border-top: 3px solid #c0c0c0 !important;
  color: #ffffff;
}

.global-chat__toggle {
  background: #c0c0c0 !important;
  border: 2px solid #c0c0c0 !important;
  color: #001e4c;
}
`;

var san_lorenzo_theme = `.dialog,
.room-view>.container {
  background: linear-gradient(
    135deg,
    #1b263c 0%, 
    #1b263c 80%,         
    #ee2130 80%,         
    #ee2130 85%,         
    #163856 85%,         
    #163856 90%,         
    #ee2130 90%,         
    #ee2130 95%,         
    #1b263c 95%,         
    #1b263c 100%
  );
  color: #ffffff;
}

.room-view>.container>.teams .player-list-view .list {
  background: linear-gradient(135deg, #1b263c 65%, #ee2130 35%);
  color: #ffffff;
}

.game-view>.bottom-section,
.stats-view {
  background-color: #1b263c;
  color: #ffffff;
}

.chatbox-view>.input input[type="text"] {
  color: #163856;
  background: linear-gradient(135deg, #ffffff, #e5e5e5);
}

.chatbox-view>.input input[type="text"]:focus {
  border: 1px solid #ee2130;
}

.dialog button,
.room-view>.container button,
.game-view>.bottom-section button {
  background-color: #073a70;
  color: #ffffff;
  transition: .2s ease;
}

.dialog button:hover,
.room-view>.container button:hover,
.game-view>.bottom-section button:hover {
  background-color: #eb1e2a;
  color: #ffffff;
}

.dialog button:disabled,
.room-view>.container button:disabled:hover {
  background-color: #444;
  color: #999;
}

.dialog>h1,
.room-view>.container>h1 {
  border-bottom-color: #ee2130;
  color: #ffffff;
}

.active-room {
  color: #ee2130 !important;
}

.settings-view .tabs .selected {
  background-color: #ee2130;
  color: #ffffff;
}

.settings-view .section select {
  background: linear-gradient(135deg, #1b263c 90%, #ee2130 10%);
  color: #ffffff;
}

.dialog .file-btn label,
.room-view>.container .file-btn label {
  background-color: #073a70;
  color: #ffffff;
}

.dialog .file-btn label:hover,
.room-view>.container .file-btn label:hover {
  background-color: #eb1e2a;
  color: #ffffff;
}

.dialog .label-input,
.room-view>.container .label-input {
  background-color: #1b263c;
  color: #ffffff;
}

.current,
.music-item {
  background: #ee2130 !important;
  color: #ffffff;
}

.music-delete {
  background: #1b263c !important;
  color: #ffffff;
}

.settings-view .section select:hover {
  background-color: #ee2130;
  color: #ffffff;
}

.replay-controls-view button,
.replay-controls-view button:hover {
  background-color: #163856;
  color: #ffffff;
}

.url-button,
.global-chat__send,
.emoji-button {
  background: #073a70 !important;
  color: #ffffff;
}

.search-room {
  border: 1px solid #ee2130 !important;
}

.avatar-card {
  background: #1b263c !important;
  color: #ffffff;
}

.active-avatar {
  border: 2px solid #ee2130 !important;
}

.global-chat__loading-bar {
  background: #ee2130 !important;
}

.global-chat {
  background: linear-gradient(135deg, #1b263c 85%, #ee2130 15%) !important;
  border-top: 3px solid #ee2130 !important;
  color: #ffffff;
}

.global-chat__toggle {
  background: #073a70 !important;
  border: 2px solid #073a70 !important;
  color: #ffffff;
}
`;

var palmar_soriano_theme = `.dialog,
.room-view>.container {
  background: linear-gradient(
    135deg,
    #050076 0%, 
    #050076 80%,         
    #0b00b8 80%,         
    #0b00b8 85%,         
    #0e5f27 85%,         
    #0e5f27 90%,         
    #178a3c 90%,         
    #178a3c 95%,         
    #050076 95%,         
    #050076 100%
  );
  color: #ffffff;
}

.room-view>.container>.teams .player-list-view .list {
  background: linear-gradient(135deg, #050076 70%, #0e5f27 30%);
  color: #ffffff;
}

.game-view>.bottom-section,
.stats-view {
  background-color: #050076;
  color: #ffffff;
}

.chatbox-view>.input input[type="text"] {
  color: #ffffff;
  background: linear-gradient(135deg, #0e5f27, #178a3c);
}

.chatbox-view>.input input[type="text"]:focus {
  border: 1px solid #178a3c;
}

.dialog button,
.room-view>.container button,
.game-view>.bottom-section button {
  background-color: #0e5f27;
  color: #ffffff;
  transition: .2s;
}

.dialog button:hover,
.room-view>.container button:hover,
.game-view>.bottom-section button:hover {
  background-color: #178a3c;
  color: #050076;
}

.dialog button:disabled,
.room-view>.container button:disabled:hover {
  background-color: #333333;
  color: #888;
}

.dialog>h1,
.room-view>.container>h1 {
  border-bottom-color: #0e5f27;
  color: #ffffff;
}

.active-room {
  color: #178a3c !important;
}

.settings-view .tabs .selected {
  background-color: #050076;
  color: #ffffff;
}

.settings-view .section select {
  background: linear-gradient(135deg, #050076 85%, #0b00b8 15%);
  color: #ffffff;
}

.dialog .file-btn label,
.room-view>.container .file-btn label {
  background-color: #0e5f27;
  color: #ffffff;
}

.dialog .file-btn label:hover,
.room-view>.container .file-btn label:hover {
  background-color: #178a3c;
  color: #050076;
}

.dialog .label-input,
.room-view>.container .label-input {
  background-color: #050076;
  color: #ffffff;
}

.current,
.music-item {
  background: #0e5f27 !important;
  color: #ffffff;
}

.music-delete {
  background: #050076 !important;
  color: #ffffff;
}

.settings-view .section select:hover {
  background-color: #0b00b8;
  color: #ffffff;
}

.replay-controls-view button,
.replay-controls-view button:hover {
  background-color: #050076;
  color: #178a3c;
}

.url-button,
.global-chat__send,
.emoji-button {
  background: #0e5f27 !important;
  color: #ffffff;
}

.search-room {
  border: 1px solid #0e5f27 !important;
}

.avatar-card {
  background: #050076 !important;
  color: #ffffff;
}

.active-avatar {
  border: 2px solid #0e5f27 !important;
}

.global-chat__loading-bar {
  background: #0e5f27 !important;
}

.global-chat {
  background: linear-gradient(135deg, #050076 90%, #0b00b8 10%) !important;
  border-top: 3px solid #0e5f27 !important;
  color: #ffffff;
}

.global-chat__toggle {
  background: #0e5f27 !important;
  border: 2px solid #0e5f27 !important;
  color: #050076;
}
`;

var racing_theme = `.dialog,
.room-view>.container {
  background: linear-gradient(
    135deg,
    #00273E 0%,     /* Azul Oscuro oficial */
    #00273E 55%,
    #029CDC 55%,    /* Celeste Racing vibrante */
    #029CDC 70%,
    #B0E0FF 70%,    /* Celeste claro fachero */
    #B0E0FF 88%,
    #FFFFFF 88%,    /* Blanco puro */
    #FFFFFF 100%
  );
  color: #FFFFFF;
}

/* Lista de jugadores */
.room-view>.container>.teams .player-list-view .list {
  background: linear-gradient(135deg, #00273E 65%, #029CDC 35%);
  color: #FFFFFF;
}

/* Secciones inferiores */
.game-view>.bottom-section,
.stats-view {
  background-color: #00273E;
  color: #FFFFFF;
}

/* Input del chat */
.chatbox-view>.input input[type="text"] {
  color: #00273E;
  background: linear-gradient(135deg, #B0E0FF, #FFFFFF);
}

.chatbox-view>.input input[type="text"]:focus {
  border: 2px solid #029CDC;
}

/* Botones principales - Celeste Racing con hover al Azul Oscuro (contraste brutal y fachero) */
.dialog button,
.room-view>.container button,
.game-view>.bottom-section button {
  background-color: #029CDC;
  color: #FFFFFF;
  transition: .2s;
}

.dialog button:hover,
.room-view>.container button:hover,
.game-view>.bottom-section button:hover {
  background-color: #00273E;
  color: #FFFFFF;
}

.dialog button:disabled,
.room-view>.container button:disabled:hover {
  background-color: #1A2A3A;
  color: #888;
}

/* Títulos */
.dialog>h1,
.room-view>.container>h1 {
  border-bottom-color: #029CDC;
  color: #FFFFFF;
}

.active-room {
  color: #029CDC !important;
}

/* Settings */
.settings-view .tabs .selected {
  background-color: #00273E;
  color: #FFFFFF;
}

.settings-view .section select {
  background: linear-gradient(135deg, #00273E 85%, #029CDC 15%);
  color: #FFFFFF;
}

.dialog .file-btn label,
.room-view>.container .file-btn label {
  background-color: #029CDC;
  color: #FFFFFF;
}

.dialog .file-btn label:hover,
.room-view>.container .file-btn label:hover {
  background-color: #00273E;
  color: #FFFFFF;
}

.dialog .label-input,
.room-view>.container .label-input {
  background-color: #00273E;
  color: #FFFFFF;
}

.current,
.music-item {
  background: #029CDC !important;
  color: #FFFFFF;
}

.music-delete {
  background: #00273E !important;
  color: #FFFFFF;
}

.settings-view .section select:hover {
  background-color: #029CDC;
  color: #FFFFFF;
}

.replay-controls-view button,
.replay-controls-view button:hover {
  background-color: #00273E;
  color: #B0E0FF;
}

.url-button,
.global-chat__send,
.emoji-button {
  background: #029CDC !important;
  color: #FFFFFF;
}

.search-room {
  border: 1px solid #029CDC !important;
}

.avatar-card {
  background: #00273E !important;
  color: #FFFFFF;
}

.active-avatar {
  border: 2px solid #029CDC !important;
}

.global-chat__loading-bar {
  background: #029CDC !important;
}

.global-chat {
  background: linear-gradient(135deg, #00273E 90%, #029CDC 10%) !important;
  border-top: 3px solid #029CDC !important;
  color: #FFFFFF;
}

.global-chat__toggle {
  background: #029CDC !important;
  border: 2px solid #029CDC !important;
  color: #00273E;
}
`;

var velez_sarsfield_theme = `.dialog,
.room-view>.container {
  background: linear-gradient(135deg, #0A539C 85%, #FFFFFF 15%);
}

.room-view>.container>.teams .player-list-view .list {
  background: linear-gradient(135deg, #0A539C 80%, #FFFFFF 20%);
}

.game-view>.bottom-section,
.stats-view {
  background-color: #0A539C;
  color: #fff;
}

.chatbox-view>.input input[type="text"] {
  color: #fff;
  background: linear-gradient(135deg, #FFFFFF, #0A539C);
}

.chatbox-view>.input input[type="text"]:focus {
  border: 1px solid #8CC1E9;
}

.dialog button,
.room-view>.container button,
.game-view>.bottom-section button {
  background-color: #FFFFFF;
  color: #0A539C;
  border: 2px solid #0A539C;
  transition: .2s;
}

.game-view>.bottom-section button:hover,
.dialog button:hover,
.room-view>.container button:hover,
.room-view button:hover {
  background-color: #8CC1E9;
  color: #0A539C;
}

.dialog button:disabled,
.room-view>.container button:disabled:hover {
  background-color: #333333;
  color: #888;
}

.dialog>h1,
.room-view>.container>h1 {
  border-bottom-color: #0A539C;
  color: #fff;
}

.active-room {
  color: #FFFFFF !important;
}

.room-view button[data-hook="start-btn"] {
  background-color: #FFFFFF;
  color: #0A539C;
  border: 2px solid #0A539C;
  transition: .2s;
}

.settings-view .tabs .selected {
  background-color: #0A539C;
  color: #fff;
}

.settings-view .section select {
  background: linear-gradient(135deg, #0A539C 85%, #FFFFFF 15%);
  color: #fff;
}

.dialog .file-btn label,
.room-view>.container .file-btn label {
  background-color: #FFFFFF;
  color: #0A539C;
  border: 1px solid #0A539C;
}

.dialog .file-btn label:hover,
.room-view>.container .file-btn label:hover {
  background-color: #8CC1E9;
  color: #0A539C;
}

.dialog .label-input,
.room-view>.container .label-input {
  background-color: #0A539C;
  color: #fff;
}

.current,
.music-item {
  background: #FFFFFF !important;
  color: #0A539C;
  border: 1px solid #0A539C;
}

.music-delete {
  background: #0A539C !important;
  color: #fff;
}

.settings-view .section select:hover {
  background-color: #0A539C;
}

.replay-controls-view button,
.replay-controls-view button:hover {
  background-color: #0A539C;
  color: #FFFFFF;
}

.url-button,
.global-chat__send,
.emoji-button {
  background: #FFFFFF !important;
  color: #0A539C;
  border: 1px solid #0A539C;
}

.search-room {
  border: 1px solid #0A539C !important;
}

.avatar-card {
  background: #0A539C !important;
  color: #fff;
}

.active-avatar {
  border: 2px solid #FFFFFF !important;
}

.global-chat__loading-bar {
  background: #FFFFFF !important;
}

.global-chat {
  background: linear-gradient(135deg, #0A539C 85%, #FFFFFF 15%) !important;
  border-top: 3px solid #FFFFFF !important;
  color: #fff;
}

.global-chat__toggle {
  background: #FFFFFF !important;
  border: 2px solid #FFFFFF !important;
  color: #0A539C;
}`;



var haxball_theme = `.dialog,
.room-view>.container {
  background-color: #1a2125
}

.room-view>.container>.teams .player-list-view .list {
  background-color: #151b1f
}

.game-view>.bottom-section {
  background-color: #14191d
}

.stats-view {
  background-color: #14191d
}

.chatbox-view>.input input[type="text"] {
  color: #f4f4f4;
  background-color: #12171a
}

.chatbox-view>.input input[type="text"]:focus {
  border: 1px solid #244967
}

.dialog button,
.room-view>.container button {
  background-color: #244967;
  transition: .2s
}

.game-view>.bottom-section button {
  background-color: #244967;
  transition: .2s
}

.game-view>.bottom-section button:hover {
  background-color: #2f5a7d
}

.dialog button:hover,
.room-view>.container button:hover {
  background-color: #2f5a7d
}

.room-view button:hover {
  background-color: #2f5a7d
}

.dialog button:disabled,
.room-view>.container button:disabled:hover {
  background-color: #383838
}

.dialog>h1,
.room-view>.container>h1 {
  border-bottom-color: #c13535
}

.active-room {
  color: #bfcfe1 !important;
  font-weight: 700
}

.room-view button[data-hook="start-btn"] {
  background-color: #3a9933;
  transition: .2s
}

.settings-view .tabs .selected {
  background-color: #244967
}

.settings-view .section select {
  background-color: #244967
}

.dialog .file-btn label,
.room-view>.container .file-btn label {
  background-color: #244967
}

.dialog .file-btn label:hover,
.room-view>.container .file-btn label:hover {
  background-color: #2f5a7d
}

.dialog .label-input,
.room-view>.container .label-input {
  background-color: #244967
}

.current {
  background: #244967 !important
}

.music-item {
  background: #244967 !important
}

.music-delete {
  background: #2f5a7d !important
}

.settings-view .section select:hover {
  background-color: #2f5a7d
}

.replay-controls-view button,
.replay-controls-view button:hover {
  background-color: #244967
}

.url-button,
.global-chat__send,
.emoji-button {
  background: #244967 !important;
  color: #fff;
  border: 1px solid #244967
}

.search-room {
  border: 1px solid #244967 !important
}

.avatar-card {
  background: #1a2125 !important;
  color: #fff
}

.active-avatar {
  border: 2px solid #c13535 !important
}

.global-chat__loading-bar {
  background: #244967 !important
}

.global-chat {
  background: #14191d !important;
  border-top: 3px solid #c13535 !important;
  color: #fff
}

.global-chat__toggle {
  background: #244967 !important;
  border: 2px solid #244967 !important;
  color: #fff
}`;

var themess = {
    'haxball': haxball_theme,
    'boca-jrs': boca_jrs_theme,
    'barcelona-fc': barcelona_fc_theme,
    'penarol-uy': penarol_theme,
    'nacional-uy': nacional_theme,
    'degrade': degrade_theme,
    'default': ``,
    'default-theme': ``,
    'dark-aqua': dark_aqua,
    'dark-purple': dark_purple,
    'red-theme': red_theme,
    'flash': flash_theme,
    'strong-red': strongRed_theme,
    'discord': discord_theme,
    'river-plate': river_theme,
    'colo-colo': colocolino_theme,
    'real-madrid': realmadrid_theme,
    'seleccion-argentina': seleccion_argentina_theme,
    'nueva-chicago': nueva_chicago_theme,
    'independiente-avellaneda': independiente_theme,
    'gimnasia-lp': gimnasia_lp_theme,
    'san-lorenzo': san_lorenzo_theme,
    'talleres-cba': talleres_theme,
    'millonarios-fc': millonarios_theme,
    'palmar-soriano': palmar_soriano_theme,
	'racing-club': racing_theme,
	'velez-sarsfield': velez_sarsfield_theme,
  };

// [SEGURIDAD] Sin lógica de versiones ni de actualización.

// Elimina los anuncios
if (document.getElementsByClassName("rightbar").length != 0) {
    document.getElementsByClassName("rightbar")[0].innerHTML = "";
}

if (document.getElementsByClassName("overflowhidden").length != 0) {
    // Header personalizado
    document.getElementsByClassName("header")[0].innerHTML = `
<span class="title"><a href="https://www.haxball.com/play">HaxBall</a></span>
<a href="https://www.haxball.com/play" class="active">Jugar</a>
    `;

    // Asigna un ID al header para facilitar su manipulación
    document.getElementsByClassName("header")[0].id = "main-header";

    // Escucha el evento de teclado para ocultar/mostrar el header con F12
    document.addEventListener("keydown", function(event) {
        if (event.key === "F12") {
            // Evita que se abra la consola de desarrollador
            event.preventDefault();
            
            // Obtén el header por su ID
            var header = document.getElementById("main-header");
            
            // Alterna la visibilidad del header
            if (header.style.display === "none") {
                header.style.display = "flex";
            } else {
                header.style.display = "none";
            }
        }
    });

    // Commandline
    let commandline = document.createElement("input");
    commandline.type = "text";
    commandline.size = 5;
    commandline.className = "commandline";
    commandline.style = "font-size: 20px";
    commandline.placeholder = "Pegue el enlace de una sala o ingrese un comando";
    document.getElementsByClassName("header")[0].after(commandline);

    // Escucha el evento de teclado para alternar la visibilidad del commandline con F10
    document.addEventListener("keydown", function(event) {
        if (event.key === "F10") {
            // Alterna el estado de visibilidad del commandline
            commandlineVisible = !commandlineVisible;

            // Muestra u oculta el commandline según el estado
            if (commandlineVisible) {
                commandline.style.display = "block"; // Muestra el commandline
            } else {
                commandline.style.display = "none"; // Oculta el commandline
            }
        }
    });
}
if (localStorage.getItem("shortcuts") == null) {
  localStorage.setItem(
    "shortcuts",
    '[["/e","/extrapolation "],["/a", "/avatar "]]'
  );
}
if (localStorage.getItem("notes") == null) {
  localStorage.setItem("notes", "[]");
}

if (localStorage.getItem("fav_rooms") == null) {
  localStorage.setItem("fav_rooms", "[]");
}

if (localStorage.getItem("extraunlock") == null) {
  localStorage.setItem("extraunlock", "false");
}

// parses commands and room links typed in the command line
commandInput = document.getElementsByClassName("commandline")[0];
commandInput.addEventListener("keyup", function (event) {
  if (event.keyCode === 13) {
    if (commandInput.value.match(/haxball.com/)) {
      const roomLink = commandInput.value.replace(/\s/g, "");
      if (roomLink.match(/^https:\/\/www\.haxball\.com\/play\?c=.{11}$/)) {
        commandInput.value = "";
        commandInput.placeholder = "Ingresando al host...";
        setTimeout(function () {
          window.location.replace(roomLink);
        }, 2000);
      } else {
        commandInput.value = "";
        commandInput.placeholder =
          "Formato incorrecto! Ej: https://www.haxball.com/play?c=xxxxxxxxx";
        setTimeout(function () {
          commandInput.placeholder = "Pegue el enlace de una sala o ingrese un comando";
        }, 5000);
      }
      return;
    }

    const commandSplit = commandInput.value.split(" ");

    switch (true) {
      case commandSplit[0] == "shortcut":
        if (commandSplit[1] == "add") {
          const newShortcut = commandInput.value
            .replace("shortcut add ", "")
            .split(",");
          commandInput.value = "";
          if (newShortcut.length != 2) {
            commandInput.value = "";
            commandInput.placeholder =
              "Wrong syntax! Example: shortcut add !c,!claim yourpassword";
            setTimeout(function () {
              commandInput.placeholder = "Pegue el enlace de una sala o ingrese un comando";
            }, 5000);
            return;
          }

          let shortcuts = JSON.parse(localStorage.getItem("shortcuts"));
          for (let i = 0; i < shortcuts.length; i++) {
            if (shortcuts[i][0] == newShortcut[0]) {
              commandInput.placeholder = `Shortcut already exists!`;
              setTimeout(function () {
                commandInput.placeholder =
                  "Pegue el enlace de una sala o ingrese un comando";
              }, 4000);
              return;
            }
          }
          shortcuts.push(newShortcut);
          localStorage.setItem("shortcuts", JSON.stringify(shortcuts));
          commandInput.placeholder = `New shortcut added: '${newShortcut[0]}' —> '${newShortcut[1]}'`;
          setTimeout(function () {
            commandInput.placeholder = "Pegue el enlace de una sala o ingrese un comando";
          }, 3000);
        } else if (commandSplit[1] == "remove") {
          const inputShortcut = commandInput.value.replace(
            "shortcut remove ",
            ""
          );
          commandInput.value = "";
          const shortcuts = JSON.parse(localStorage.getItem("shortcuts"));
          let updatedShortcuts = [];

          for (let i = 0; i < shortcuts.length; i++) {
            if (shortcuts[i][0] != inputShortcut)
              updatedShortcuts.push(shortcuts[i]);
          }

          if (shortcuts.length == updatedShortcuts.length) {
            commandInput.placeholder = `Type 'shortcut list' to check the shortcuts you added`;
            setTimeout(function () {
              commandInput.placeholder = "Pegue el enlace de una sala o ingrese un comando";
            }, 4000);
          } else {
            localStorage.setItem("shortcuts", JSON.stringify(updatedShortcuts));
            commandInput.placeholder = `Shortcut removed`;
            setTimeout(function () {
              commandInput.placeholder = "Pegue el enlace de una sala o ingrese un comando";
            }, 3000);
          }
        } else if (commandSplit[1] == "list") {
          const shortcuts = JSON.parse(localStorage.getItem("shortcuts"));
          commandInput.value = "";
          if (shortcuts.length == 0) {
            commandInput.placeholder = `You haven't set any shortcuts`;
            setTimeout(function () {
              commandInput.placeholder = "Pegue el enlace de una sala o ingrese un comando";
            }, 3000);
            return;
          }
          let shortcutsString = "Shortcuts list\n\n";
          for (let i = 0; i < shortcuts.length; i++)
            shortcutsString += `'${shortcuts[i][0]}' —> '${shortcuts[i][1]}'\n`;
          window.alert(shortcutsString);
          commandInput.placeholder = "Pegue el enlace de una sala o ingrese un comando";
        }
        break;

      case commandSplit[0] == "notes":
        let notes = JSON.parse(localStorage.getItem("notes"));
        if (commandSplit[1] == "add") {
          const newNote = commandInput.value.replace("notes add ", "");

          notes.push(newNote);
          localStorage.setItem("notes", JSON.stringify(notes));

          commandInput.value = "";
          commandInput.placeholder = `New note added: '${newNote}'`;
        } else if (commandSplit[1] == "remove") {
          const index =
            parseInt(commandInput.value.replace("notes remove ", "")) - 1;
          commandInput.value = "";
          if (index >= notes.length) {
            commandInput.placeholder = `Invalid number. Check again by typing 'notes list'`;
            return;
          }

          commandInput.placeholder = `Removed note: '${notes[index]}'`;
          notes.splice(index, 1);
          localStorage.setItem("notes", JSON.stringify(notes));
          setTimeout(function () {
            commandInput.placeholder = "Pegue el enlace de una sala o ingrese un comando";
          }, 2000);
        } else if (commandSplit[1] == "list") {
          commandInput.value = "";
          if (notes.length != 0) {
            let notesString = "Notes list\n\n";
            for (let i = 0; i < notes.length; i++) {
              notesString += `[${i + 1}] ${notes[i]}\n\n`;
            }
            window.alert(notesString);
          } else {
            commandInput.placeholder = "No guardaste ninguna nota";
          }
        }
        setTimeout(function () {
          commandInput.placeholder = "Pegue el enlace de una sala o ingrese un comando";
        }, 3000);

        break;

      // [SEGURIDAD] Comando "auth" eliminado: no se guarda ni se muestra
      // la clave privada de Player Auth desde la app.

      case commandSplit[0] == "avatar":
        commandInput.value = "";
        if (commandSplit[1]) {
          localStorage.setItem("avatar", commandSplit[1]);
          commandInput.placeholder = "Nuevo avatar puesto! Recargando HaxBall...";
          setTimeout(function () {
            window.location.reload(true);
          }, 2000);
        } else {
          const currentAvatar = localStorage.getItem("avatar");
          commandInput.placeholder =
            currentAvatar == null
              ? `No avatar set`
              : `Avatar actual: ${currentAvatar.substring(0, 2)}`;
          setTimeout(function () {
            commandInput.placeholder = "Pegue el enlace de una sala o ingrese un comando";
          }, 3000);
        }

        break;

      case commandSplit[0] == "clearavatar":
        commandInput.value = "";
        localStorage.removeItem("avatar");
        commandInput.placeholder = "Avatar borrado! Recargando HaxBall...";
        setTimeout(function () {
          window.location.reload(true);
        }, 2000);

      case commandSplit[0] == "extra":
        if (isNaN(commandSplit[1]) == false) {
          
        } else if (commandInput.value == "extra") {
          const value = localStorage.getItem("extrapolation");
          commandInput.value = "";
          commandInput.placeholder =
            value == null
              ? `No extrapolation set`
              : `Extrapolation actual: ${value}`;
          setTimeout(function () {
            commandInput.placeholder = "Pegue el enlace de una sala o ingrese un comando";
          }, 3000);
        }
        break;

      case commandSplit[0] == "favrooms":
        commandInput.value = "";
        let favRoomsString = "Salas Favoritas\n\n";
        const favRooms = JSON.parse(localStorage.getItem("fav_rooms"));
        if (favRooms.length != 0) {
          for (let i = 0; i < favRooms.length; i++)
            favRoomsString += favRooms[i] + "\n";
          window.alert(favRoomsString);
        } else {
          commandInput.placeholder =
            "No has añadido ninguna sala a tus Favoritos!";
          setTimeout(function () {
            commandInput.placeholder = "Pegue el enlace de una sala o ingrese un comando";
          }, 2000);
        }
        break;

      case commandSplit[0] == "help":
        commandInput.value = "";
        window.alert(
          `Commands list

•Chat shortcuts A -> B
(A is what you type in chat
and B is what appears)
shortcut list
shortcut add A,B
shortcut remove A

•Notes
notes add yournote
notesremove notenumber
notes list

•Extrapolation (view/unlock)
extra
extraunlock

•Avatar (view/update/clear)
avatar
avatar newavatar
clearavatar

•Favourite Rooms
favrooms

•HaxBall Client info
help
info`
        );
        break;

      case commandSplit[0] == "info":
        commandInput.value = "";
        window.alert(
          `HaxBall by GLH
Esta aplicación fue desarrollada por GLH para ofrecerte la mejor experiencia en HaxBall. 🎮

"HaxBall by GLH" es una aplicación de escritorio diseñada para que juegues HaxBall de manera más fluida, cómoda y sin interrupciones.

🚀 Beneficios de usar nuestra app:
✅ Mejor rendimiento y menor latencia.
✅ Sin necesidad de navegador ni anuncios.
✅ Personalización con temas y fondos exclusivos.
✅ Funciones adicionales y atajos para facilitar el juego.

💡 Seguimos mejorando y añadiendo nuevas funciones. Tu apoyo es fundamental para seguir optimizando la app.`
        );
        break;

    }
  }
});

// borrowed from Haxball-Room-Extension 'content.js'
// wait until the game in iFrame loads, then continue
function waitForElement(selector) {
  return new Promise(function (resolve, reject) {
    var element = document
      .getElementsByClassName("gameframe")[0]
      .contentWindow.document.querySelector(selector);

    if (element) {
      resolve(element);
      return;
    }

    var observer = new MutationObserver(function (mutations) {
      mutations.forEach(function (mutation) {
        var nodes = Array.from(mutation.addedNodes);
        for (var node of nodes) {
          if (node.matches && node.matches(selector)) {
            resolve(node);
            return;
          }
        }
      });
    });

    observer.observe(
      document.getElementsByClassName("gameframe")[0].contentWindow.document,
      { childList: true, subtree: true }
    );
  });
}

// obeserver to detect changes to views
// and add custom buttons/shortcuts in chat
viewObserver = new MutationObserver(function (mutations) {
  candidates = mutations
    .flatMap((x) => Array.from(x.addedNodes))
    .filter((x) => x.className);
  if (candidates.length == 1) {
    const tempView = candidates[0].className;
    switch (true) {
      case tempView == "game-view":
        var gameframe =
          document.documentElement.getElementsByClassName("gameframe")[0];

        // waits for shortcuts in chat
        let chatInput = gameframe.contentWindow.document.querySelector(
          '[data-hook="input"]'
        );
        chatInput.addEventListener("keyup", function () {
          const shortcuts = JSON.parse(localStorage.getItem("shortcuts"));
          for (let i = 0; i < shortcuts.length; i++) {
            if (chatInput.value == shortcuts[i][0]) {
              chatInput.value = shortcuts[i][1];
              return;
            }
          }
        });

        // TranspUI button to change css
        const bottomRightButtons =
          gameframe.contentWindow.document.getElementsByClassName(
            "buttons"
          )[0];

        let transpButton = document.createElement("button");
        transpButton.id = "invisui-btn";
        transpButton.innerHTML = "👁️";
        transpButton.addEventListener(
          "click",
          function () {
            if (localStorage.getItem("transp_ui") == "false") {
              localStorage.setItem("transp_ui", "true");
              let node = document.createElement("style");
              node.id = "invisui-style";
              node.appendChild(
                document.createTextNode(
                  '.game-view > .bottom-section {\nposition: absolute;\nleft: 0px;\nright: 0px;\nbottom: 0px;\nbackground: rgba(26, 33, 37, 0);\n}\n.game-view > .bottom-section > .stats-view {\nbackground: rgba(26, 33, 37, 0);\n}\n.game-view > .bottom-section > .chatbox-view > .input input[type="text"] {\nbackground: rgba(26, 33, 37, 0);\n}\n.game-view > .bottom-section button {\nbackground: rgba(26, 33, 37, 0);\n}\n.game-state-view .bar {\nbackground: rgba(26, 33, 37, 0);\n}'
                )
              );
              window.frames[0].document.head.appendChild(node);
            } else {
              localStorage.setItem("transp_ui", "false");
              window.frames[0].document.head.innerHTML =
                window.frames[0].document.head.innerHTML.replace(
                  '.game-view > .bottom-section {\nposition: absolute;\nleft: 0px;\nright: 0px;\nbottom: 0px;\nbackground: rgba(26, 33, 37, 0);\n}\n.game-view > .bottom-section > .stats-view {\nbackground: rgba(26, 33, 37, 0);\n}\n.game-view > .bottom-section > .chatbox-view > .input input[type="text"] {\nbackground: rgba(26, 33, 37, 0);\n}\n.game-view > .bottom-section button {\nbackground: rgba(26, 33, 37, 0);\n}\n.game-state-view .bar {\nbackground: rgba(26, 33, 37, 0);\n}',
                  ""
                );
            }
          },
          false
        );
        bottomRightButtons.appendChild(transpButton);

        injectMoreOption(gameframe.contentWindow.document);

        break;

      case tempView == "roomlist-view":
        var gameframe =
          document.documentElement.getElementsByClassName("gameframe")[0];
        const splitter =
          gameframe.contentWindow.document.getElementsByClassName(
            "splitter"
          )[0];

        // listens for clicks on the roomlist
        // to switch between 'Add Room' / 'Del Room'
        splitter.addEventListener(
          "click",
          function () {
            const selectedRoom = this.getElementsByClassName("selected")[0];
            let favButton =
              this.getElementsByClassName("buttons")[0].children[4];
            if (
              typeof selectedRoom !== "undefined" &&
              typeof favButton !== "undefined"
            ) {
              const selectedRoomName =
                selectedRoom.querySelector('[data-hook="name"]').innerHTML;

              tempActivityState = selectedRoomName;
              const favRooms = JSON.parse(localStorage.getItem("fav_rooms"));
              favRooms.includes(selectedRoomName) == true
                ? (favButton.innerHTML =
                    '<i class="icon-star"></i><div>Eliminar Sala</div>')
                : (favButton.innerHTML =
                    '<i class="icon-star"></i><div>Añadir Sala</div>');
            }
          },
          false
        );

        const roomListButtons = splitter.getElementsByClassName("buttons")[0];

        //'Add/Del Room' button to add/delete a room to the Favourites
        let addFavButton = document.createElement("button");
        addFavButton.id = "addfav-btn";
        addFavButton.innerHTML = '<i class="icon-star"></i><div>Añadir Sala</div>';

        addFavButton.addEventListener(
          "click",
          function () {
            var gameframe =
              document.documentElement.getElementsByClassName("gameframe")[0];
            const splitter =
              gameframe.contentWindow.document.getElementsByClassName(
                "splitter"
              )[0];
            const selectedRoom = splitter.getElementsByClassName("selected")[0];
            if (typeof selectedRoom !== "undefined") {
              const selectedRoomName =
                selectedRoom.querySelector('[data-hook="name"]').innerHTML;
              const favRooms = JSON.parse(localStorage.getItem("fav_rooms"));
              let updatedFavRooms = [];
              if (favRooms.includes(selectedRoomName) == false) {
                updatedFavRooms = favRooms;
                updatedFavRooms.push(selectedRoomName);
              } else {
                for (let i = 0; i < favRooms.length; i++) {
                  if (favRooms[i] != selectedRoomName)
                    updatedFavRooms.push(favRooms[i]);
                }
              }
              localStorage.setItem(
                "fav_rooms",
                JSON.stringify(updatedFavRooms)
              );
            }
          },
          false
        );
        roomListButtons.insertBefore(
          addFavButton,
          roomListButtons.childNodes[3]
        );

        // 'Show Rooms' button to show the Favourite Rooms
        let showFavButton = document.createElement("button");
        showFavButton.id = "showfav-btn";
        showFavButton.innerHTML =
          '<i class="icon-star"></i><div>Mostrar Favoritos</div>';

        showFavButton.addEventListener(
          "click",
          function () {
            var gameframe =
              document.documentElement.getElementsByClassName("gameframe")[0];
            const roomsList =
              gameframe.contentWindow.document.getElementsByClassName(
                "list"
              )[0];
            const roomsRows =
              roomsList.querySelector('[data-hook="list"]').rows;
            const favRooms = JSON.parse(localStorage.getItem("fav_rooms"));
            for (let i = 0; i < roomsRows.length; i++) {
              let roomName = roomsRows[i].querySelector(
                '[data-hook = "name"]'
              ).innerHTML;
              if (favRooms.includes(roomName) == false)
                roomsRows[i].style.display = "none";
            }
          },
          false
        );
        roomListButtons.insertBefore(
          showFavButton,
          roomListButtons.childNodes[4]
        );


        tempActivityName = '🔎 Viendo lista de salas 👀';
        tempActivityState = '...';
        setActivity(tempActivityName, tempActivityState);

        break;

      case tempView == "game-view":
        // Get game-view
        tempActivityName = '⚽ Jugando ahora: '
        setActivity(tempActivityName, tempActivityState);
        break;

      case tempView == "room-view":
        tempActivityName = '⚽ Jugando ahora: '
        setActivity(tempActivityName, tempActivityState);
        break;

      case tempView == "dialog settings-view":
        tempActivityName = '⚽ Jugando ahora: '
        setActivity(tempActivityName, tempActivityState);
        break;
      
        case tempView == "connecting-view":
          tempActivityName = '⚽ Jugando ahora: '
          setActivity(tempActivityName, tempActivityState);
          break;


      case tempView == "game-state-view":
        tempActivityName = '⚽ Jugando ahora: '
        setActivity(tempActivityName, tempActivityState);
        break;
    }
  }
});

// [SEGURIDAD] Discord Rich Presence deshabilitado.
// Se eliminó la conexión por IPC con Discord y el clientId.
// Se conserva un no-op para las llamadas existentes de la UI.
function setActivity() {}

var tempActivityName = '';
var tempActivityState = '';

// borrowed from Haxball-Room-Extension 'content.js'
// checks for changes in the page
init = waitForElement("div[class$='view']");
init.then(function (value) {
  currentView = value.parentNode;
  viewObserver.observe(currentView, {
    characterData: false,
    childList: true,
    attributes: false,
    subtree: true,
  });
});


const injectMoreOption = (document) => {
  let buttonsList = document.querySelector('.buttons');
  let popup = document.querySelector('[data-hook="popups"]')

  const moreButton = document.createElement('button');
  moreButton.innerHTML = '<i class="fas fa-external-link-alt"></i> 🎨';

  buttonsList.appendChild(moreButton);

  const clearCurrentOption = () => {
      let moreMenu = document.querySelectorAll('.more-button');

      moreMenu.forEach((btn) => btn.classList.remove('current'));
  }

  moreButton.addEventListener('click', (evn) => {
      popup.style.display = 'flex';

      popup.innerHTML = `<div class="dialog more-view">


      <h1 class="more-header" id="more-header">Más  <button data-hook="close">Cerrar</button></h1>
      
      <div class="tabs">
          <button class="more-button themes-button"><i class="fas fa-palette"></i> 🎨 Temas </button>
          <button class="more-button backgrounds-button"><i class="fas fa-paint-brush"></i> 🖼️ Fondos </button>
      </div>
  
      <div class="tabcontent" id="tabcontent">
        
      </div>
  </div>`

      const close = document.querySelector('[data-hook="close"]');
      const themesButton = document.querySelector('.themes-button');
      const backgroundsButton = document.querySelector('.backgrounds-button');
      themesButton.addEventListener('click', (env) => {
          injectThemes(document);

          clearCurrentOption();
          env.target.classList.add('current');
      });

      backgroundsButton.addEventListener('click', (env) => {

          injectBackgrounds(document);
          clearCurrentOption();
          env.target.classList.add('current');
      });


      close.addEventListener('click', (env) => {
          popup.style.display = 'none';
      });
  });

};

const clearRadius = (document) => {
  const themesButton = document.querySelectorAll('.theme');
  themesButton.forEach((btn) => btn.classList.remove('current-theme'));
};

const injectThemes = (document) => {
    let container = document.getElementById('tabcontent');
  
  container.innerHTML = `
    <div class="themes-list">
<button id="theme haxball"><div class="theme haxball">🟦 HaxBall</div></button>
<button id="theme default-theme"><div class="theme default-theme">⚪ HaxBall HTML</div></button>
<button id="theme dark-aqua"><div class="theme dark-aqua">💎 Azul Neón</div></button>
<button id="theme dark-purple"><div class="theme dark-purple">🔮 Violeta Nocturno</div></button>
<button id="theme red-theme"><div class="theme red-theme">🌑 Rojo Oscuro</div></button>
<button id="theme flash"><div class="theme flash">⚡ HaxBall Flash</div></button>
<button id="theme strong-red"><div class="theme strong-red">🟥 Rojo Intenso</div></button>
<button id="theme discord"><div class="theme discord">👾 Discord</div></button>
<button id="theme degrade"><div class="theme degrade">🌈 Degradé</div></button>

<!-- Equipos de fútbol -->
<button id="theme boca-jrs"><div class="theme boca-jrs">💙💛 Boca Jrs</div></button>
<button id="theme river-plate"><div class="theme river-plate">🔴⚪ River Plate</div></button>
<button id="theme independiente-avellaneda"><div class="theme independiente-avellaneda">🔴👹 Independiente</div></button>
<button id="theme racing-club"><div class="theme racing-club"> ⚪🔵 Racing Club</div></button>
<button id="theme san-lorenzo"><div class="theme san-lorenzo">🔵🔴 San Lorenzo</div></button>
<button id="theme barcelona-fc"><div class="theme barcelona-fc">🔵🔴 Barcelona FC</div></button>
<button id="theme real-madrid"><div class="theme real-madrid">👑⚪ Real Madrid</div></button>
<button id="theme penarol-uy"><div class="theme penarol-uy">🟡⚫ Peñarol</div></button>
<button id="theme nacional-uy"><div class="theme nacional-uy">🔵⚪ Nacional de Montevideo</div></button>
<button id="theme colo-colo"><div class="theme colo-colo">⚪⚫ Colo Colo</div></button>
<button id="theme seleccion-argentina"><div class="theme seleccion-argentina">🇦🇷 Selección Argentina</div></button>
<button id="theme nueva-chicago"><div class="theme nueva-chicago">🟢⚫ Nueva Chicago</div></button>
<button id="theme gimnasia-lp"><div class="theme gimnasia-lp">🐺💙 Gimnasia LP</div></button>
<button id="theme talleres-cba"><div class="theme talleres-cba">🔵⚪ Talleres</div></button>
<button id="theme millonarios-fc"><div class="theme millonarios-fc">🔵⚪ Millonarios FC</div></button>
<button id="theme palmar-soriano"><div class="theme palmar-soriano">🟢🔵 Palmar Soriano</div></button>
<button id="theme velez-sarsfield"><div class="theme velez-sarsfield">⚪🔵 Velez</div></button>

    <div/>
    `;


  //Last theme
  const lastThemeName = localStorage.getItem('currentTheme') || 'haxball';

  const currentThemeButton = document.querySelector(`.${lastThemeName}`)

  currentThemeButton.classList.add('current-theme');

  const themesButton = document.querySelectorAll('.theme');

  themesButton.forEach((btn) => {
      btn.addEventListener('click', (env) => {
          let themeTag = document.querySelector('#themeStyle');

          let themeName = env.target.classList[1];

          setTheme(themeName);

          if (themeTag) themeTag.remove();

          clearRadius(document);
          env.target.classList.add('current-theme');
      });
  })
};


const setTheme = (themeName) => {
  const themeTag = mainDocument.getElementById('themeStyle');
  const themeCss = themess[themeName];

  if (themeTag) themeTag.remove();

  var gameframe =
          document.documentElement.getElementsByClassName("gameframe")[0];
  
  gameframe.contentWindow.document.head.insertAdjacentHTML("beforeend", `<style id="themeStyle">${themeCss}</style>`);
  mainDocument.head.insertAdjacentHTML("beforeend", `<style id="themeStyle">${themeCss}</style>`);

  localStorage.setItem('currentTheme', themeName);
}

//**LOAD LAST THEME**/
// Migración única al rediseño HaxBall (no pisa la elección posterior del usuario)
const THEME_VERSION = 'haxball-v1';
if (localStorage.getItem('themeVersion') !== THEME_VERSION) {
    localStorage.setItem('currentTheme', 'haxball');
    localStorage.setItem('themeVersion', THEME_VERSION);
}

let theme = localStorage.getItem('currentTheme') || 'haxball';

setTheme(theme);


let backgrounds = {
  '0': {
      url: 'https://crewapp.crewplays.com/backgrounds/image-1.jpg',
      isCover: false,
      isRepeat: true,
      id: 0,
      name: 'Default',
  },
  '1': {
      url: 'https://static.wixstatic.com/media/3dcf19_b4b4f0881cf4481fbc2c07416226e04e~mv2.png',
      isCover: false,
      isRepeat: true,
      id: 1,
      name: 'GLH'
  },
  '2': {
      url: 'https://static.wixstatic.com/media/3dcf19_95fd9c73469c438aa271fc8acac752fa~mv2.jpg',
      isCover: true,
      isRepeat: false,
      id: 2,
      name: 'Estadio'
  },
  '3': {
      url: 'https://static.wixstatic.com/media/3dcf19_0807327372fa435ba50873c439e31dff~mv2.png',
      isCover: true,
      isRepeat: false,
      id: 3,
      name: 'Boca Jrs'
  },
  '4': {
      url: 'https://static.wixstatic.com/media/3dcf19_e2be290716824da388ba27844dbee153~mv2.png',
      isCover: true,
      isRepeat: false,
      id: 4,
      name: 'River Plate'
  },
  '5': {
      url: 'https://static.wixstatic.com/media/3dcf19_19109641c1c849e2922968a567d7a9b2~mv2.png',
      isCover: true,
      isRepeat: false,
      id: 5,
      name: 'Argentina 2022'
  },
  '6': {
      url: 'https://static.wixstatic.com/media/3dcf19_f9da107cf39a48cbbee05632a8d6dbba~mv2.png',
      isCover: true,
      isRepeat: false,
      id: 6,
      name: 'Kame House'
  },
  '7': {
      url: 'https://static.wixstatic.com/media/3dcf19_1850ef339fbf442b81a8323996a15775~mv2.png',
      isCover: true,
      isRepeat: false,
      id: 5,
      name: 'Grand Theft Auto'
  },
  '8': {
      url: 'https://static.wixstatic.com/media/3dcf19_a375ef0f029e40bdbc69215d95a3243a~mv2.jpg',
      isCover: true,
      isRepeat: false,
      id: 8,
      name: 'Estadio II'
  },
  '9': {
      url: 'https://static.wixstatic.com/media/3dcf19_fd0aa5ccf21143768ec391588d537150~mv2.png',
      isCover: true,
      isRepeat: false,
      id: 9,
      name: 'Libertadores'
  },
  '10': {
      url: 'https://static.wixstatic.com/media/3dcf19_f69f083487f8446aaa3ea83a58968314~mv2.png',
      isCover: true,
      isRepeat: false,
      id: 10,
      name: 'Champions League'
  },
  '11': {
      url: 'https://static.wixstatic.com/media/3dcf19_4a07741bebfc4f14b45d59fca94e8f69~mv2.jpg',
      isCover: true,
      isRepeat: false,
      id: 11,
      name: 'RSR'
  },
'12': {
    url: 'https://static.wixstatic.com/media/3dcf19_b429b3ff15a1496d80c79efdd397261a~mv2.png', // URL de la imagen
    isCover: true, // true para cubrir toda la pantalla, false para repetir
    isRepeat: false, // true si deseas que la imagen se repita en mosaico
    id: 12, // Asegúrate de que el ID sea único
    name: 'Peñarol' // Nombre del fondo
},
'13': {
    url: 'https://static.wixstatic.com/media/3dcf19_d8ea803f8ade4cf7ab8350ec6641278d~mv2.png', // URL de la imagen
    isCover: true, // true para cubrir toda la pantalla, false para repetir
    isRepeat: false, // true si deseas que la imagen se repita en mosaico
    id: 13, // Asegúrate de que el ID sea único
    name: 'Nacional de Montevideo' // Nombre del fondo
},
'14': {
    url: 'https://static.wixstatic.com/media/3dcf19_4f3d7923e1f34e5bae253f66f350fe4a~mv2.png', // URL de la imagen
    isCover: true, // true para cubrir toda la pantalla, false para repetir
    isRepeat: false, // true si deseas que la imagen se repita en mosaico
    id: 14, // Asegúrate de que el ID sea único
    name: 'Colo Colo' // Nombre del fondo
},
'15': {
    url: 'https://static.wixstatic.com/media/3dcf19_cf38624c988747d3bada9dbf3da45722~mv2.png', // URL de la imagen
    isCover: true, // true para cubrir toda la pantalla, false para repetir
    isRepeat: false, // true si deseas que la imagen se repita en mosaico
    id: 15, // Asegúrate de que el ID sea único
    name: 'FC Barcelona' // Nombre del fondo
},
'16': {
    url: 'https://static.wixstatic.com/media/3dcf19_1f2750f3aea6443196a1f5d2c2cb3a28~mv2.png', // URL de la imagen
    isCover: true, // true para cubrir toda la pantalla, false para repetir
    isRepeat: false, // true si deseas que la imagen se repita en mosaico
    id: 16, // Asegúrate de que el ID sea único
    name: 'Real Madrid' // Nombre del fondo
},
'17': {
    url: 'https://static.wixstatic.com/media/3dcf19_c61f7a2f9a8a47f78f8f2cdd4515802a~mv2.png', // URL de la imagen
    isCover: true, // true para cubrir toda la pantalla, false para repetir
    isRepeat: false, // true si deseas que la imagen se repita en mosaico
    id: 17, // Asegúrate de que el ID sea único
    name: 'Independiente' // Nombre del fondo
},
'18': {
    url: 'https://static.wixstatic.com/media/3dcf19_5b9f7103209948f3bb2bb09fe2145dac~mv2.png', // URL de la imagen
    isCover: true, // true para cubrir toda la pantalla, false para repetir
    isRepeat: false, // true si deseas que la imagen se repita en mosaico
    id: 18, // Asegúrate de que el ID sea único
    name: 'Gimnasia (LP)' // Nombre del fondo
},
'19': {
    url: 'https://static.wixstatic.com/media/3dcf19_0c3d68b5886c4b4ba666e136f11319af~mv2.png', // URL de la imagen
    isCover: true, // true para cubrir toda la pantalla, false para repetir
    isRepeat: false, // true si deseas que la imagen se repita en mosaico
    id: 19, // Asegúrate de que el ID sea único
    name: 'San Lorenzo' // Nombre del fondo
},
'20': {
    url: 'https://static.wixstatic.com/media/3dcf19_5e3ed32d84174ddbaeb478d9aa781a39~mv2.png', // URL de la imagen
    isCover: true, // true para cubrir toda la pantalla, false para repetir
    isRepeat: false, // true si deseas que la imagen se repita en mosaico
    id: 20, // Asegúrate de que el ID sea único
    name: 'Talleres' // Nombre del fondo
},
'21': {
    url: 'https://static.wixstatic.com/media/3dcf19_74c76239e57a4747a73f284ddf8f34eb~mv2.png', // URL de la imagen
    isCover: true, // true para cubrir toda la pantalla, false para repetir
    isRepeat: false, // true si deseas que la imagen se repita en mosaico
    id: 21, // Asegúrate de que el ID sea único
    name: 'Millonarios FC' // Nombre del fondo
},
'22': {
    url: 'https://static.wixstatic.com/media/3dcf19_0677c846ff674bc0acd390dac8b9a462~mv2.png', // URL de la imagen
    isCover: true, // true para cubrir toda la pantalla, false para repetir
    isRepeat: false, // true si deseas que la imagen se repita en mosaico
    id: 22, // Asegúrate de que el ID sea único
    name: 'Palmar Soriano' // Nombre del fondo
},
'23': {
    url: 'https://static.wixstatic.com/media/3dcf19_add991263b694247ac581fcfb7d0d7a1~mv2.png', // URL de la imagen
    isCover: true, // true para cubrir toda la pantalla, false para repetir
    isRepeat: false, // true si deseas que la imagen se repita en mosaico
    id: 23, // Asegúrate de que el ID sea único
    name: 'Velez' // Nombre del fondo
},
'24': {
    url: 'https://static.wixstatic.com/media/3dcf19_d9b88553374241b9b6d8cfbbc4d9bcdd~mv2.png', // URL de la imagen
    isCover: true, // true para cubrir toda la pantalla, false para repetir
    isRepeat: false, // true si deseas que la imagen se repita en mosaico
    id: 24, // Asegúrate de que el ID sea único
    name: 'Racing Club' // Nombre del fondo
},
}//**BACKGROUND**/

// Inyectar estilos para los botones de background
const injectStyles = () => {
  const style = document.createElement('style');
  style.innerHTML = `
    .background-card-btn {
      border: 2px solid transparent;
      padding: 10px;
      margin: 5px;
      background-color: #1a2125;
      color: #f4f4f4;
      cursor: pointer;
      border-radius: 8px;
      transition: all 0.2s ease-in-out;
    }

    .background-card-btn:hover {
      border-color: #244967;
    }

    .background-card-btn.current-background {
      border: 3px solid #c13535;
      background-color: #244967;
      box-shadow: 0 0 10px rgba(36, 73, 103, 0.5);
    }
  `;
  document.head.appendChild(style);
};

// Aplicar fondo si ya estaba guardado
let background = JSON.parse(localStorage.getItem('background'));

if (background) {
    mainDocument.body.style.backgroundImage = `url('${background.url}')`;
    mainDocument.body.style.backgroundSize = background.isCover ? 'cover' : 'auto';
}

// Quitar la clase resaltada de todos los botones
const clearRadiusBackground = (document) => {
  const backgroundButtons = document.querySelectorAll('.background-card-btn');
  backgroundButtons.forEach((btn) => btn.classList.remove('current-background'));
};

// Inyectar los botones y lógica de selección
const injectBackgrounds = (document) => {
  let container = document.querySelector('.tabcontent');
  if (!container) return;
  let backgroundsString = '';

  for (let background in backgrounds) {
      backgroundsString += `
      <button class="background-card-btn" data-id="${background}">
          ${backgrounds[background].name} 
          <img class="background-card" 
               id="${background}" 
               cover="${backgrounds[background].isCover}" 
               repeat="${backgrounds[background].isRepeat}" 
               width="100" height="120" 
               src="${backgrounds[background].url}" 
               style="display: none;">
          </img>
      </button>
      `;
  }

  container.innerHTML = `
    <div class="backgrounds-wrapper">
        ${backgroundsString}
    </div>
  `;

  let currentBackground = JSON.parse(localStorage.getItem('background'));
  if (currentBackground) {
    document
      .querySelector(`.background-card-btn[data-id="${currentBackground.id || '0'}"]`)
      ?.classList.add('current-background');
  }

  let allButtons = document.querySelectorAll('.background-card-btn');
  allButtons.forEach((button) => {
      button.addEventListener('click', (env) => {
          let card = button.querySelector('.background-card');
          let id = card.getAttribute('id');
          let src = card.getAttribute('src');
          let isCover = JSON.parse(card.getAttribute('cover'));

          clearRadiusBackground(document);
          button.classList.add('current-background');

          if (!Number(id)) {
              document.body.style.backgroundImage = null;
              document.body.style.backgroundSize = null;
              localStorage.removeItem('background');
              return;
          }

          document.body.style.backgroundImage = `url('${src}')`;
          document.body.style.backgroundSize = isCover ? 'cover' : 'auto';

          localStorage.setItem('background', JSON.stringify({ ...backgrounds[id], id }));
      });
  });
};

// 👇 Llamadas principales para que funcione todo
injectStyles();          // Inyecta los estilos al <head>
injectBackgrounds(document);  // Crea los botones y maneja eventos
