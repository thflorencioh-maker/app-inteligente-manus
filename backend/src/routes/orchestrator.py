import os
from flask import Blueprint, request, jsonify
from openai import OpenAI
import google.generativeai as genai

orchestrator_bp = Blueprint('orchestrator', __name__)

# Configurar clientes das APIs
openai_client = OpenAI(api_key=os.environ.get('OPENAI_API_KEY'))
genai.configure(api_key=os.environ.get('GEMINI_API_KEY'))

def analyze_request(prompt):
    """
    Analisa a requisição do usuário e decide qual modelo usar.
    Esta é a lógica de orquestração inteligente.
    """
    prompt_lower = prompt.lower()
    
    # Lógica de decisão baseada em palavras-chave e contexto
    if any(keyword in prompt_lower for keyword in ['código', 'programar', 'python', 'javascript', 'função']):
        return 'openai'
    elif any(keyword in prompt_lower for keyword in ['análise', 'raciocínio', 'complexo', 'matemática']):
        return 'gemini'
    elif len(prompt) > 500:
        # Para prompts longos, usar Gemini (melhor contexto)
        return 'gemini'
    else:
        # Por padrão, usar OpenAI
        return 'openai'

def call_openai(prompt, model='gpt-4.1-mini'):
    """Chama a API da OpenAI."""
    try:
        response = openai_client.chat.completions.create(
            model=model,
            messages=[
                {"role": "system", "content": "Você é um assistente inteligente e prestativo."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.7,
            max_tokens=1000
        )
        return {
            'success': True,
            'model': model,
            'provider': 'OpenAI',
            'response': response.choices[0].message.content
        }
    except Exception as e:
        return {
            'success': False,
            'error': str(e)
        }

def call_gemini(prompt, model='gemini-2.5-flash'):
    """Chama a API do Gemini."""
    try:
        model_instance = genai.GenerativeModel(model)
        response = model_instance.generate_content(prompt)
        return {
            'success': True,
            'model': model,
            'provider': 'Gemini',
            'response': response.text
        }
    except Exception as e:
        return {
            'success': False,
            'error': str(e)
        }

@orchestrator_bp.route('/chat', methods=['POST'])
def chat():
    """
    Endpoint principal que recebe a mensagem do usuário e orquestra a resposta.
    """
    data = request.get_json()
    
    if not data or 'message' not in data:
        return jsonify({'error': 'Mensagem não fornecida'}), 400
    
    user_message = data['message']
    strategy = data.get('strategy', 'auto')  # auto, openai, gemini, both
    
    # Se a estratégia for 'auto', decidir qual modelo usar
    if strategy == 'auto':
        chosen_model = analyze_request(user_message)
        
        if chosen_model == 'openai':
            result = call_openai(user_message)
        else:
            result = call_gemini(user_message)
        
        if result['success']:
            return jsonify({
                'strategy': 'auto',
                'chosen_provider': result['provider'],
                'model': result['model'],
                'response': result['response']
            })
        else:
            return jsonify({'error': result['error']}), 500
    
    # Se a estratégia for 'both', chamar ambos os modelos
    elif strategy == 'both':
        openai_result = call_openai(user_message)
        gemini_result = call_gemini(user_message)
        
        return jsonify({
            'strategy': 'both',
            'openai': openai_result,
            'gemini': gemini_result
        })
    
    # Se a estratégia for específica (openai ou gemini)
    elif strategy == 'openai':
        result = call_openai(user_message)
        if result['success']:
            return jsonify({
                'strategy': 'openai',
                'provider': result['provider'],
                'model': result['model'],
                'response': result['response']
            })
        else:
            return jsonify({'error': result['error']}), 500
    
    elif strategy == 'gemini':
        result = call_gemini(user_message)
        if result['success']:
            return jsonify({
                'strategy': 'gemini',
                'provider': result['provider'],
                'model': result['model'],
                'response': result['response']
            })
        else:
            return jsonify({'error': result['error']}), 500
    
    else:
        return jsonify({'error': 'Estratégia inválida'}), 400

@orchestrator_bp.route('/health', methods=['GET'])
def health():
    """Endpoint de health check."""
    return jsonify({
        'status': 'healthy',
        'message': 'Orquestrador funcionando corretamente'
    })

