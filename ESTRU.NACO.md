Especificação física do banco de dados

Implemente as seguintes tabelas exatamente com os campos e características descritos abaixo.

1. users

Armazena os usuários do sistema.

Campo	Tipo	Restrições
id	BIGINT	PK, Identity
name	VARCHAR(150)	NOT NULL
email	VARCHAR(180)	NOT NULL, UNIQUE
password	VARCHAR(255)	NOT NULL
phone	VARCHAR(20)	NULL
birth_date	DATE	NULL
role	VARCHAR(30)	NOT NULL, DEFAULT 'user'
status	VARCHAR(20)	NOT NULL, DEFAULT 'active'
created_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
updated_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
2. accounts

Armazena as contas financeiras dos usuários.

Campo	Tipo	Restrições
id	BIGINT	PK, Identity
user_id	BIGINT	FK users.id, NOT NULL
name	VARCHAR(100)	NOT NULL
type	VARCHAR(30)	NOT NULL
institution	VARCHAR(150)	NULL
initial_balance	DECIMAL(15,2)	NOT NULL, DEFAULT 0
status	VARCHAR(20)	NOT NULL, DEFAULT 'active'
created_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
updated_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
3. categories

Armazena categorias financeiras globais e personalizadas.

Campo	Tipo	Restrições
id	BIGINT	PK, Identity
user_id	BIGINT	FK users.id, NULL
name	VARCHAR(100)	NOT NULL
type	VARCHAR(20)	NOT NULL
color	VARCHAR(20)	NULL
icon	VARCHAR(100)	NULL
is_default	BOOLEAN	NOT NULL, DEFAULT FALSE
status	VARCHAR(20)	NOT NULL, DEFAULT 'active'
created_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
updated_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
4. transactions

Armazena receitas e despesas cadastradas.

Campo	Tipo	Restrições
id	BIGINT	PK, Identity
user_id	BIGINT	FK users.id, NOT NULL
account_id	BIGINT	FK accounts.id, NOT NULL
category_id	BIGINT	FK categories.id, NULL
type	VARCHAR(20)	NOT NULL
description	VARCHAR(200)	NOT NULL
amount	DECIMAL(15,2)	NOT NULL
competence_date	DATE	NOT NULL
due_date	DATE	NULL
payment_date	DATE	NULL
status	VARCHAR(20)	NOT NULL, DEFAULT 'pending'
notes	TEXT	NULL
created_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
updated_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
5. financial_movements

Armazena movimentações que efetivamente alteram o saldo das contas.

Campo	Tipo	Restrições
id	BIGINT	PK, Identity
user_id	BIGINT	FK users.id, NOT NULL
account_id	BIGINT	FK accounts.id, NOT NULL
transaction_id	BIGINT	FK transactions.id, NULL
transfer_id	BIGINT	FK transfers.id, NULL
type	VARCHAR(20)	NOT NULL
amount	DECIMAL(15,2)	NOT NULL
movement_date	TIMESTAMPTZ	NOT NULL
description	VARCHAR(200)	NULL
created_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
6. recurring_expenses

Armazena as despesas recorrentes.

Campo	Tipo	Restrições
id	BIGINT	PK, Identity
user_id	BIGINT	FK users.id, NOT NULL
account_id	BIGINT	FK accounts.id, NOT NULL
category_id	BIGINT	FK categories.id, NULL
description	VARCHAR(200)	NOT NULL
amount	DECIMAL(15,2)	NOT NULL
frequency	VARCHAR(20)	NOT NULL
start_date	DATE	NOT NULL
end_date	DATE	NULL
next_occurrence	DATE	NOT NULL
status	VARCHAR(20)	NOT NULL, DEFAULT 'active'
created_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
updated_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
7. credit_cards

Armazena os cartões de crédito.

Campo	Tipo	Restrições
id	BIGINT	PK, Identity
user_id	BIGINT	FK users.id, NOT NULL
account_id	BIGINT	FK accounts.id, NOT NULL
name	VARCHAR(100)	NOT NULL
institution	VARCHAR(150)	NULL
credit_limit	DECIMAL(15,2)	NOT NULL
closing_day	SMALLINT	NOT NULL
due_day	SMALLINT	NOT NULL
status	VARCHAR(20)	NOT NULL, DEFAULT 'active'
created_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
updated_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
8. purchases

Armazena compras realizadas nos cartões.

Campo	Tipo	Restrições
id	BIGINT	PK, Identity
user_id	BIGINT	FK users.id, NOT NULL
credit_card_id	BIGINT	FK credit_cards.id, NOT NULL
description	VARCHAR(200)	NOT NULL
total_amount	DECIMAL(15,2)	NOT NULL
purchase_date	DATE	NOT NULL
installments_count	SMALLINT	NOT NULL, DEFAULT 1
status	VARCHAR(20)	NOT NULL, DEFAULT 'active'
created_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
updated_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
9. invoices

Armazena as faturas dos cartões.

Campo	Tipo	Restrições
id	BIGINT	PK, Identity
user_id	BIGINT	FK users.id, NOT NULL
credit_card_id	BIGINT	FK credit_cards.id, NOT NULL
reference_month	SMALLINT	NOT NULL
reference_year	SMALLINT	NOT NULL
closing_date	DATE	NOT NULL
due_date	DATE	NOT NULL
total_amount	DECIMAL(15,2)	NOT NULL, DEFAULT 0
status	VARCHAR(20)	NOT NULL, DEFAULT 'open'
paid_at	TIMESTAMPTZ	NULL
created_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
updated_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
10. installments

Armazena as parcelas das compras.

Campo	Tipo	Restrições
id	BIGINT	PK, Identity
purchase_id	BIGINT	FK purchases.id, NOT NULL
invoice_id	BIGINT	FK invoices.id, NOT NULL
installment_number	SMALLINT	NOT NULL
amount	DECIMAL(15,2)	NOT NULL
due_date	DATE	NOT NULL
status	VARCHAR(20)	NOT NULL, DEFAULT 'pending'
created_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
updated_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
11. transfers

Armazena as transferências entre contas.

Campo	Tipo	Restrições
id	BIGINT	PK, Identity
user_id	BIGINT	FK users.id, NOT NULL
source_account_id	BIGINT	FK accounts.id, NOT NULL
destination_account_id	BIGINT	FK accounts.id, NOT NULL
amount	DECIMAL(15,2)	NOT NULL
transfer_date	TIMESTAMPTZ	NOT NULL
description	VARCHAR(200)	NULL
status	VARCHAR(20)	NOT NULL, DEFAULT 'completed'
created_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
updated_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
12. financial_goals

Armazena as metas financeiras.

Campo	Tipo	Restrições
id	BIGINT	PK, Identity
user_id	BIGINT	FK users.id, NOT NULL
name	VARCHAR(150)	NOT NULL
description	TEXT	NULL
target_amount	DECIMAL(15,2)	NOT NULL
deadline	DATE	NULL
status	VARCHAR(20)	NOT NULL, DEFAULT 'active'
created_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
updated_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
13. goal_contributions

Armazena aportes e retiradas das metas.

Campo	Tipo	Restrições
id	BIGINT	PK, Identity
goal_id	BIGINT	FK financial_goals.id, NOT NULL
type	VARCHAR(20)	NOT NULL
amount	DECIMAL(15,2)	NOT NULL
movement_date	TIMESTAMPTZ	NOT NULL
description	VARCHAR(200)	NULL
created_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
14. budgets

Armazena os orçamentos mensais.

Campo	Tipo	Restrições
id	BIGINT	PK, Identity
user_id	BIGINT	FK users.id, NOT NULL
month	SMALLINT	NOT NULL
year	SMALLINT	NOT NULL
status	VARCHAR(20)	NOT NULL, DEFAULT 'active'
created_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
updated_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
15. budget_categories

Relaciona orçamentos com categorias.

Campo	Tipo	Restrições
id	BIGINT	PK, Identity
budget_id	BIGINT	FK budgets.id, NOT NULL
category_id	BIGINT	FK categories.id, NOT NULL
limit_amount	DECIMAL(15,2)	NOT NULL
created_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
16. password_resets

Armazena solicitações de recuperação de senha.

Campo	Tipo	Restrições
id	BIGINT	PK, Identity
user_id	BIGINT	FK users.id, NOT NULL
token_hash	VARCHAR(255)	NOT NULL
expires_at	TIMESTAMPTZ	NOT NULL
used_at	TIMESTAMPTZ	NULL
created_at	TIMESTAMPTZ	NOT NULL, DEFAULT NOW()
2. Constraints obrigatórias adicionais

Implemente também:

CHECK para valores monetários positivos nas transações, compras, parcelas, transferências e contribuições.
CHECK para os tipos permitidos em cada entidade.
CHECK para dias de fechamento e vencimento entre 1 e 31.
CHECK para mês entre 1 e 12.
UNIQUE (user_id, month, year) em budgets.
UNIQUE (budget_id, category_id) em budget_categories.
UNIQUE (credit_card_id, reference_month, reference_year) em invoices.
UNIQUE (purchase_id, installment_number) em installments.
CHECK para impedir source_account_id = destination_account_id.
Índices para todas as FKs e campos de busca frequente.
3. Regras adicionais de integridade

As FKs devem garantir também o isolamento entre usuários. Utilize constraints compostas ou validações transacionais para impedir relacionamentos entre registros pertencentes a usuários diferentes.

Na tabela financial_movements:

Uma movimentação deve estar vinculada a uma transação ou transferência.
Não permitir que esteja vinculada simultaneamente a uma transação e transferência, salvo se houver justificativa explícita.
Evitar duplicidade de movimentações para uma mesma operação.
Utilizar valores positivos e representar entradas e saídas pelo campo type.

Na tabela installments:

A soma das parcelas deve corresponder ao total da compra.
Cada parcela deve pertencer à fatura correta conforme o ciclo do cartão.
4. Entrega

Crie as migrations, models, relacionamentos, repositories, services, controllers e endpoints para todas as tabelas.

Não omita nenhum campo desta especificação. Não substitua os campos por estruturas genéricas. Mantenha os nomes das colunas exatamente como definidos, salvo necessidade técnica devidamente documentada.