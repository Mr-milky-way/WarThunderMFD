const urlParams = new URLSearchParams(window.location.search);
const IP = urlParams.get('ip');
const PORT = urlParams.get('port');
const ICONTYPE = urlParams.get('iconType');

var FriendlyColor = Cookies.get('FriendlyColor');
var EnemyColor = Cookies.get('EnemyColor');