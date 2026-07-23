import 'tek-ms-ds/dist/style.css';
import { Confirm } from './confirm';

const app = document.querySelector<HTMLDivElement>('#app')!;

const confirm = new Confirm(app);

confirm.render({
  amount: 7500,
  articles: 3,
  dailyTotal: 55000,
  onNewSale: () => {
    console.log('nouvelle vente');
  },
  OnClickRecu: () => {

  }
});
