// @vitest-environment jsdom
import { describe, test, expect, beforeEach, afterEach, vi } from 'vitest';
import { Confirm } from './index'; // À ajuster selon l'emplacement réel
import type { RenderInterfaceConfirm } from './index';

// Mock de la fonction de formatage globale
vi.mock('../constants', () => ({
  fmt: (value: number) => `${value} F CFA`,
}));

describe('Confirm Component (ms-confirm)', () => {
  let confirmComponent: Confirm;
  let container: HTMLElement;
  let mockData: RenderInterfaceConfirm;

  beforeEach(() => {
    // 1. Fixer la date et l'heure pour éviter les faux négatifs
    vi.useFakeTimers();
    const mockDate = new Date(2026, 5, 23, 14, 30); // 23 Juin 2026 à 14:30
    vi.setSystemTime(mockDate);

    // 2. Préparer le DOM de test
    container = document.createElement('div');
    document.body.innerHTML = '';
    document.body.appendChild(container);

    confirmComponent = new Confirm(container);

    // 3. Données de test par défaut
    mockData = {
      amount: 4500,
      articles: 2,
      dailyTotal: 94500,
      onNewSale: vi.fn(), // Mock Vitest pour intercepter l'appel
    };
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  // TEST 1 : Vérification de l'affichage global et du formatage
  test('Should render transaction details correctly with frozen time', () => {
    confirmComponent.render(mockData);

    // Vérification de l'heure figée
    const timeElement = container.querySelector('#confirm-time');
    expect(timeElement?.textContent).toBe("Aujourd'hui à 14:30");

    // Vérification du montant et du total du jour
    expect(container.querySelector('#confirm-amount')?.textContent).toBe(
      '4500 F CFA'
    );
    expect(container.innerHTML).toContain('94500 F CFA');

    // Vérification du pluriel des produits
    expect(container.innerHTML).toContain('2 produits');
  });

  // TEST 2 : Vérification du singulier pour un produit unique
  test('Should display singular product label when articles count equals 1', () => {
    mockData.articles = 1;
    confirmComponent.render(mockData);

    expect(container.innerHTML).toContain('1 produit');
    expect(container.innerHTML).not.toContain('1 produits');
  });

  // TEST 3 : Redéclenchement de l'animation du tampon (Stamp)
  test('Should trigger the stamp animation lifecycle', () => {
    confirmComponent.render(mockData);

    const stamp = container.querySelector('#confirm-stamp');
    expect(stamp).not.toBeNull();
    // Le composant doit s'assurer que la classe est bien présente après le hack de reflow (offsetWidth)
    expect(stamp?.classList.contains('stamping')).toBe(true);
  });

  // TEST 4 : Clic sur "+ Nouvelle vente"
  test('Should call onNewSale callback when clicking the new sale button', () => {
    confirmComponent.render(mockData);

    const newSaleBtn = container.querySelector(
      '#btn-new-sale'
    ) as HTMLButtonElement;
    expect(newSaleBtn).not.toBeNull();

    // Simulation du clic de Maman sur l'écran
    newSaleBtn.click();

    // On vérifie que l'orchestrateur a bien reçu le signal pour réinitialiser l'application
    expect(mockData.onNewSale).toHaveBeenCalledTimes(1);
  });
});
