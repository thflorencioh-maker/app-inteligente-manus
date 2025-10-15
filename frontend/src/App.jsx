import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Loader2, Send, Brain, Sparkles } from 'lucide-react'
import './App.css'

function App() {
  const [message, setMessage] = useState('')
  const [strategy, setStrategy] = useState('auto')
  const [response, setResponse] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!message.trim()) {
      return
    }

    setLoading(true)
    setError(null)
    setResponse(null)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: message,
          strategy: strategy
        })
      })

      if (!res.ok) {
        throw new Error('Erro ao processar a requisição')
      }

      const data = await res.json()
      setResponse(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const getProviderColor = (provider) => {
    if (provider === 'OpenAI') return 'bg-green-500'
    if (provider === 'Gemini') return 'bg-blue-500'
    return 'bg-gray-500'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Brain className="w-12 h-12 text-primary animate-pulse" />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              Orquestrador Inteligente
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Inteligência Artificial que escolhe o melhor modelo para você
          </p>
        </div>

        {/* Strategy Selector */}
        <Card className="mb-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Estratégia de Orquestração
            </CardTitle>
            <CardDescription>
              Escolha como deseja que a IA processe sua mensagem
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <Button
                variant={strategy === 'auto' ? 'default' : 'outline'}
                onClick={() => setStrategy('auto')}
                className="transition-all duration-200 hover:scale-105"
              >
                🤖 Auto
              </Button>
              <Button
                variant={strategy === 'openai' ? 'default' : 'outline'}
                onClick={() => setStrategy('openai')}
                className="transition-all duration-200 hover:scale-105"
              >
                🟢 OpenAI
              </Button>
              <Button
                variant={strategy === 'gemini' ? 'default' : 'outline'}
                onClick={() => setStrategy('gemini')}
                className="transition-all duration-200 hover:scale-105"
              >
                🔵 Gemini
              </Button>
              <Button
                variant={strategy === 'both' ? 'default' : 'outline'}
                onClick={() => setStrategy('both')}
                className="transition-all duration-200 hover:scale-105"
              >
                ⚡ Ambos
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Input Form */}
        <Card className="mb-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <CardTitle>Sua Mensagem</CardTitle>
            <CardDescription>
              Digite sua pergunta ou comando abaixo
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Textarea
                placeholder="Ex: Explique o que é inteligência artificial..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="min-h-[120px] resize-none transition-all duration-200 focus:ring-2"
                disabled={loading}
              />
              <Button 
                type="submit" 
                className="w-full transition-all duration-200 hover:scale-105"
                disabled={loading || !message.trim()}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processando...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Enviar
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Error Display */}
        {error && (
          <Card className="mb-6 border-destructive animate-fade-in">
            <CardHeader>
              <CardTitle className="text-destructive">Erro</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-destructive">{error}</p>
            </CardContent>
          </Card>
        )}

        {/* Response Display */}
        {response && (
          <div className="space-y-4 animate-fade-in">
            {response.strategy === 'both' ? (
              <>
                {/* OpenAI Response */}
                {response.openai && response.openai.success && (
                  <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-l-green-500">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                          <Badge className={getProviderColor('OpenAI')}>
                            OpenAI
                          </Badge>
                          {response.openai.model}
                        </CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="whitespace-pre-wrap leading-relaxed">
                        {response.openai.response}
                      </p>
                    </CardContent>
                  </Card>
                )}

                {/* Gemini Response */}
                {response.gemini && response.gemini.success && (
                  <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-l-blue-500">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                          <Badge className={getProviderColor('Gemini')}>
                            Gemini
                          </Badge>
                          {response.gemini.model}
                        </CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="whitespace-pre-wrap leading-relaxed">
                        {response.gemini.response}
                      </p>
                    </CardContent>
                  </Card>
                )}
              </>
            ) : (
              <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-l-primary">
                <CardHeader>
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <CardTitle className="flex items-center gap-2">
                      <Badge className={getProviderColor(response.chosen_provider || response.provider)}>
                        {response.chosen_provider || response.provider}
                      </Badge>
                      {response.model}
                    </CardTitle>
                    {response.strategy === 'auto' && (
                      <Badge variant="outline" className="animate-pulse">
                        Escolhido Automaticamente
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="whitespace-pre-wrap leading-relaxed">
                    {response.response}
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p>Desenvolvido com ❤️ usando React, Flask, OpenAI e Gemini</p>
        </div>
      </div>
    </div>
  )
}

export default App

