import { fmt } from '../constants';

export interface RenderInterfaceConfirm {
  amount: number;
  articles: number;
  dailyTotal: number;
  onNewSale: () => void;
  onClickRecu?: () => void;
}

export class Confirm {
  private el: HTMLElement;

  constructor(mountPoint: HTMLElement) {
    this.el = mountPoint;
  }

  render(interfaceRender: RenderInterfaceConfirm): void {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const time = `Aujourd'hui à ${hh}:${mm}`;
    const articleLabel =
      interfaceRender.articles === 1
        ? '1 produit'
        : `${interfaceRender.articles} produits`;

    this.el.innerHTML = `
      <div id="confirm-screen">
        <div class="stamp lg" id="confirm-stamp"></div>
        <h2>Vente confirmée !</h2>
        <div class="desc">Transaction enregistrée avec succès</div>
        <div class="timestamp" id="confirm-time">${time}</div>
        <div class="amount-pill">
          <div class="lab">MONTANT ENCAISSÉ</div>
          <div class="amt" id="confirm-amount">${fmt(interfaceRender.amount)}</div>
        </div>
        <div class="detail-box">
          <div class="detail-line"><span class="k">Articles vendus</span><span class="v">${articleLabel}</span></div>
          <div class="detail-line"><span class="k">Mode de paiement</span><span class="v">Espèces</span></div>
          <div class="detail-line"><span class="k">Total du jour mis à jour</span><span class="v accent">${fmt(interfaceRender.dailyTotal)}</span></div>
        </div>
        <div class="confirm-actions">
          <button class="btn-ghost" id="btn-receipt">Reçu</button>
          <button class="btn-new" id="btn-new-sale">+ Nouvelle vente</button>
        </div>
      </div>
    `;

    const screen = this.el.querySelector<HTMLElement>('#confirm-screen')!;
    screen.style.display = 'flex';

    const stamp = this.el.querySelector<HTMLElement>('#confirm-stamp')!;
    stamp.classList.remove('stamping');
    void stamp.offsetWidth;
    stamp.classList.add('stamping');

    this.el.querySelector('#btn-new-sale')?.addEventListener('click', () => {
      interfaceRender.onNewSale();
    });
    this.el.querySelector('#btn-receipt')?.addEventListener('click', () => {
      interfaceRender.onClickRecu?.();
    });
  }
}
