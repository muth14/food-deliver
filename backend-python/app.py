from flask import Flask, jsonify, request
from flask_cors import CORS
import os

app = Flask(__name__)
CORS(app)

orders = []
order_id_seq = 1

@app.route('/api/orders', methods=['GET'])
def list_orders():
    return jsonify(orders)

@app.route('/api/orders', methods=['POST'])
def create_order():
    global order_id_seq
    data = request.json or {}
    order = {
        'id': order_id_seq,
        'items': data.get('items', []),
        'total': data.get('total', 0),
        'customer': data.get('customer', {})
    }
    order_id_seq += 1
    orders.append(order)
    return jsonify(order), 201

@app.route('/health')
def health():
    return jsonify({'status': 'ok', 'service': 'python-backend'})

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 3002))
    app.run(host='0.0.0.0', port=port)
