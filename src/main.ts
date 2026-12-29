import './gaya/dasar.css';
import './gaya/permainan.css';
import './gaya/panggung2d.css';
import { Aplikasi } from './aplikasi';
import { siapkanOffline } from './pasang';

const a = new Aplikasi();
void a.mulai();
siapkanOffline(() => a.layar === 'awal');
