import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormArray } from '@angular/forms';
import { Apollo, gql } from 'apollo-angular';

const LIST_CONTRACTS = gql`
query {
  contracts {
    id
    unitId
    startDate
    endDate
    totalAmount
    installments { id dueDate amount paid }
  }
}`;

const CREATE_CONTRACT = gql`
mutation($input: CreateContractInput!) {
  createContract(input: $input) {
    id
  }
}`;

@Component({
  standalone: true,
  selector: 'app-contracts',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
  <div class="card">
    <h2 style="margin-top:0;">Contratos</h2>

    <form [formGroup]="form" (ngSubmit)="onSubmit()" style="margin-bottom:16px;">
      <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;">
        <div>
          <label>Unidade (UUID)</label>
          <input formControlName="unitId" placeholder="UUID" style="width:100%;padding:8px;border-radius:8px;border:1px solid #1f2937;background:#0b1220;color:#e5e7eb"/>
        </div>
        <div>
          <label>Valor Total</label>
          <input type="number" formControlName="totalAmount" style="width:100%;padding:8px;border-radius:8px;border:1px solid #1f2937;background:#0b1220;color:#e5e7eb"/>
        </div>
        <div>
          <label>Início</label>
          <input type="date" formControlName="startDate" style="width:100%;padding:8px;border-radius:8px;border:1px solid #1f2937;background:#0b1220;color:#e5e7eb"/>
        </div>
        <div>
          <label>Fim</label>
          <input type="date" formControlName="endDate" style="width:100%;padding:8px;border-radius:8px;border:1px solid #1f2937;background:#0b1220;color:#e5e7eb"/>
        </div>
      </div>

      <h3>Parcelas</h3>
      <div formArrayName="installments">
        <div *ngFor="let p of installments.controls; let i = index" [formGroupName]="i" class="card" style="margin:8px 0;">
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;">
            <input type="date" formControlName="dueDate"/>
            <input type="number" formControlName="amount" placeholder="Valor"/>
            <label><input type="checkbox" formControlName="paid"/> Pago</label>
          </div>
        </div>
      </div>
      <button type="button" class="btn" (click)="addInstallment()" style="margin-right:8px;">Adicionar parcela</button>
      <button class="btn" type="submit" [disabled]="form.invalid || busy()">Salvar</button>
      <div *ngIf="formError" style="color:#fca5a5;margin-top:8px;">{{formError}}</div>
    </form>

    <div>
      <h3>Lista</h3>
      <div *ngFor="let c of contracts" class="card" style="margin:8px 0;">
        <div><strong>ID:</strong> {{c.id}}</div>
        <div><strong>Total:</strong> {{c.totalAmount}}</div>
        <div><strong>Parcelas:</strong> {{c.installments.length}}</div>
      </div>
    </div>
  </div>
  `
})
export class ContractsComponent {
  contracts: any[] = [];
  busy = signal(false);
  formError: string | null = null;

  form = this.fb.group({
    unitId: ['', [Validators.required]],
    startDate: ['', [Validators.required]],
    endDate: ['', [Validators.required]],
    totalAmount: [0, [Validators.required, Validators.min(0)]],
    installments: this.fb.array([])
  });

  get installments() {
    return this.form.get('installments') as FormArray;
  }

  constructor(private fb: FormBuilder, private apollo: Apollo) {
    this.load();
    this.addInstallment();
  }

  addInstallment() {
    this.installments.push(this.fb.group({
      dueDate: ['', Validators.required],
      amount: [0, [Validators.required, Validators.min(0.01)]],
      paid: [false]
    }));
  }

  async load() {
    const res = await this.apollo.query<any>({ query: LIST_CONTRACTS, fetchPolicy: 'no-cache' }).toPromise();
    this.contracts = res?.data?.contracts ?? [];
  }

  async onSubmit() {
    this.formError = null;
    if (this.form.invalid) {
      this.formError = 'Preencha todos os campos obrigatórios.';
      return;
    }
    this.busy.set(true);
    try {
      const v = this.form.value;
      const input = {
        unitId: v.unitId,
        startDate: v.startDate,
        endDate: v.endDate,
        totalAmount: Number(v.totalAmount),
        installments: (v.installments ?? []).map((i: any) => ({
          dueDate: i.dueDate,
          amount: Number(i.amount),
          paid: !!i.paid
        }))
      };
      await this.apollo.mutate({ mutation: CREATE_CONTRACT, variables: { input } }).toPromise();
      await this.load();
      this.form.reset();
      this.installments.clear();
      this.addInstallment();
    } catch (e: any) {
      this.formError = e?.message ?? 'Erro ao salvar';
    } finally {
      this.busy.set(false);
    }
  }
}


