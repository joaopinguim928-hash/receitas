from flask import Flask, render_template, request, redirect, url_for
import sqlite3

app = Flask(__name__)

# Conectar ao banco de dados SQLite (será criado se não existir)
conn = sqlite3.connect('receitas.db', check_same_thread=False)
cursor = conn.cursor()

# Criar tabela de receitas
cursor.execute('''
CREATE TABLE IF NOT EXISTS receitas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    ingredientes TEXT NOT NULL,
    instrucoes TEXT NOT NULL
)
''')
conn.commit()

@app.route('/')
def index():
    cursor.execute('SELECT * FROM receitas')
    receitas = cursor.fetchall()
    return render_template('index.html', receitas=receitas)

@app.route('/adicionar', methods=['GET', 'POST'])
def adicionar():
    if request.method == 'POST':
        nome = request.form['nome']
        ingredientes = request.form['ingredientes']
        instrucoes = request.form['instrucoes']
        cursor.execute('INSERT INTO receitas (nome, ingredientes, instrucoes) VALUES (?, ?, ?)', (nome, ingredientes, instrucoes))
        conn.commit()
        return redirect(url_for('index'))
    return render_template('adicionar.html')

@app.route('/ver/<int:id>')
def ver(id):
    cursor.execute('SELECT * FROM receitas WHERE id = ?', (id,))
    receita = cursor.fetchone()
    return render_template('ver.html', receita=receita)

@app.route('/deletar/<int:id>')
def deletar(id):
    cursor.execute('DELETE FROM receitas WHERE id = ?', (id,))
    conn.commit()
    return redirect(url_for('index'))

if __name__ == '__main__':
    app.run(debug=True)