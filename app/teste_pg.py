import psycopg2

print("Iniciando teste...")

try:
    conn = psycopg2.connect(
        host="127.0.0.1",
        port="5432",
        dbname="bpo_financeiro",
        user="postgres",
        password="postgres"
    )

    print("Conectado!")

    conn.close()

except Exception as e:
    print("ERRO:")
    print(repr(e))