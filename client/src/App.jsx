import { useState } from "react";
import axios from "axios";

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!text.trim()) {
      setError("Veuillez entrer un texte!");
      return;
    }

    setLoading(true);
    setError("");
    setResult("");

    try {
      const res = await axios.post("http://localhost:5000/api/generate-text", {
        prompt: text,
      });
      
      setResult(res.data.result);
    } catch (error) {
      console.error("Erreur:", error);
      const errorMsg = error.response?.data?.error || "Une erreur est survenue";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    alert("✅ Texte copié dans le presse-papier!");
  };

  const handleClear = () => {
    setText("");
    setResult("");
    setError("");
  };

  return (
    <div style={{ 
      minHeight: "100vh", 
      background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #7e22ce 100%)", 
      padding: "20px",
      fontFamily: "'Inter', 'Segoe UI', sans-serif"
    }}>
      
      {/* Container principal */}
      <div style={{ 
        maxWidth: "1100px", 
        margin: "0 auto", 
        background: "rgba(255, 255, 255, 0.98)", 
        borderRadius: "24px", 
        padding: "50px 40px", 
        boxShadow: "0 25px 80px rgba(0,0,0,0.4)",
        backdropFilter: "blur(10px)"
      }}>
        
        {/* Header avec logo et titre */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <div style={{ fontSize: "80px", marginBottom: "10px" }}>✨</div>
          <h1 style={{ 
            fontSize: "52px", 
            margin: "0 0 15px 0", 
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontWeight: "900",
            letterSpacing: "-1px"
          }}>
            Assistant d'Écriture IA
          </h1>
          <p style={{ 
            color: "#6b7280", 
            fontSize: "18px",
            fontWeight: "500",
            margin: "0"
          }}>
            Propulsé par l'intelligence artificielle 🚀
          </p>
        </div>

        {/* Section de description des fonctionnalités */}
        <div style={{ 
          background: "linear-gradient(135deg, #f0f9ff 0%, #e0e7ff 100%)",
          borderRadius: "16px",
          padding: "25px 30px",
          marginBottom: "35px",
          border: "2px solid #c7d2fe"
        }}>
          <h2 style={{ 
            fontSize: "20px", 
            color: "#4338ca", 
            margin: "0 0 15px 0",
            fontWeight: "700"
          }}>
            🎯 Fonctionnalités
          </h2>
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", 
            gap: "15px" 
          }}>
            <div style={{ display: "flex", alignItems: "start", gap: "10px" }}>
              <span style={{ fontSize: "24px" }}>📝</span>
              <div>
                <strong style={{ color: "#1e293b" }}>Correction orthographique</strong>
                <p style={{ margin: "3px 0 0 0", fontSize: "14px", color: "#64748b" }}>
                  Détecte et corrige toutes les fautes d'orthographe
                </p>
              </div>
            </div>
            
            <div style={{ display: "flex", alignItems: "start", gap: "10px" }}>
              <span style={{ fontSize: "24px" }}>✍️</span>
              <div>
                <strong style={{ color: "#1e293b" }}>Amélioration grammaticale</strong>
                <p style={{ margin: "3px 0 0 0", fontSize: "14px", color: "#64748b" }}>
                  Restructure les phrases pour plus de clarté
                </p>
              </div>
            </div>
            
            <div style={{ display: "flex", alignItems: "start", gap: "10px" }}>
              <span style={{ fontSize: "24px" }}>🎨</span>
              <div>
                <strong style={{ color: "#1e293b" }}>Optimisation du style</strong>
                <p style={{ margin: "3px 0 0 0", fontSize: "14px", color: "#64748b" }}>
                  Rend votre texte plus fluide et professionnel
                </p>
              </div>
            </div>
            
            <div style={{ display: "flex", alignItems: "start", gap: "10px" }}>
              <span style={{ fontSize: "24px" }}>⚡</span>
              <div>
                <strong style={{ color: "#1e293b" }}>Traitement instantané</strong>
                <p style={{ margin: "3px 0 0 0", fontSize: "14px", color: "#64748b" }}>
                  Résultats en quelques secondes
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Zone de saisie du texte */}
        <div style={{ marginBottom: "25px" }}>
          <label style={{ 
            display: "flex", 
            alignItems: "center",
            gap: "8px",
            fontWeight: "700", 
            marginBottom: "12px", 
            color: "#1f2937",
            fontSize: "16px"
          }}>
            <span style={{ fontSize: "22px" }}>📝</span>
            Votre texte original
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Écrivez ou collez votre texte ici... Par exemple : 'j'ai fait plusieur erreures dans se text'"
            style={{
              width: "100%",
              height: "180px",
              padding: "18px",
              border: "2px solid #e5e7eb",
              borderRadius: "12px",
              fontSize: "16px",
              resize: "vertical",
              fontFamily: "inherit",
              transition: "all 0.3s ease",
              outline: "none",
              boxSizing: "border-box"
            }}
            onFocus={(e) => e.target.style.borderColor = "#8b5cf6"}
            onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
            disabled={loading}
          />
          <div style={{ 
            display: "flex", 
            justifyContent: "space-between", 
            alignItems: "center",
            marginTop: "10px" 
          }}>
            <span style={{ 
              color: "#9ca3af", 
              fontSize: "13px",
              fontWeight: "500"
            }}>
              {text.length} caractère{text.length > 1 ? 's' : ''}
            </span>
            {text && (
              <button 
                onClick={handleClear}
                style={{ 
                  background: "none", 
                  border: "none", 
                  color: "#ef4444", 
                  cursor: "pointer", 
                  fontSize: "14px", 
                  fontWeight: "600",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  padding: "5px 10px",
                  borderRadius: "6px",
                  transition: "background 0.2s"
                }}
                onMouseEnter={(e) => e.target.style.background = "#fee2e2"}
                onMouseLeave={(e) => e.target.style.background = "none"}
              >
                🗑️ Effacer
              </button>
            )}
          </div>
        </div>

        {/* Bouton principal d'action */}
        <button
          onClick={handleSubmit}
          disabled={loading || !text.trim()}
          style={{
            width: "100%",
            padding: "20px",
            background: loading || !text.trim() ? "#d1d5db" : "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
            color: "white",
            border: "none",
            borderRadius: "12px",
            fontSize: "18px",
            fontWeight: "700",
            cursor: loading || !text.trim() ? "not-allowed" : "pointer",
            marginBottom: "25px",
            transition: "all 0.3s ease",
            boxShadow: loading || !text.trim() ? "none" : "0 4px 15px rgba(139, 92, 246, 0.4)",
            transform: loading ? "scale(0.98)" : "scale(1)"
          }}
          onMouseEnter={(e) => {
            if (!loading && text.trim()) {
              e.target.style.transform = "scale(1.02)";
              e.target.style.boxShadow = "0 6px 25px rgba(139, 92, 246, 0.5)";
            }
          }}
          onMouseLeave={(e) => {
            if (!loading) {
              e.target.style.transform = "scale(1)";
              e.target.style.boxShadow = "0 4px 15px rgba(139, 92, 246, 0.4)";
            }
          }}
        >
          {loading ? (
            <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
              <span style={{ 
                display: "inline-block", 
                width: "20px", 
                height: "20px", 
                border: "3px solid rgba(255,255,255,0.3)",
                borderTop: "3px solid white",
                borderRadius: "50%",
                animation: "spin 1s linear infinite"
              }}></span>
              ⏳ L'IA analyse votre texte...
            </span>
          ) : (
            "🚀 Corriger et améliorer avec l'IA"
          )}
        </button>

        {/* Message d'erreur */}
        {error && (
          <div style={{ 
            padding: "18px 20px", 
            background: "#fef2f2", 
            border: "2px solid #fca5a5", 
            borderRadius: "12px", 
            color: "#991b1b",
            marginBottom: "25px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontWeight: "500"
          }}>
            <span style={{ fontSize: "24px" }}>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {/* Résultat amélioré */}
        {result && (
          <div style={{ 
            marginTop: "35px",
            animation: "fadeIn 0.5s ease-in"
          }}>
            <label style={{ 
              display: "flex", 
              alignItems: "center",
              gap: "8px",
              fontWeight: "700", 
              marginBottom: "12px", 
              color: "#1f2937",
              fontSize: "16px"
            }}>
              <span style={{ fontSize: "22px" }}>✨</span>
              Texte amélioré par l'IA
            </label>
            <div style={{
              padding: "25px",
              background: "linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)",
              borderRadius: "12px",
              marginBottom: "18px",
              border: "2px solid #6ee7b7",
              boxShadow: "0 4px 15px rgba(110, 231, 183, 0.2)"
            }}>
              <p style={{ 
                margin: "0", 
                lineHeight: "1.8", 
                whiteSpace: "pre-wrap", 
                color: "#064e3b",
                fontSize: "16px",
                fontWeight: "500"
              }}>
                {result}
              </p>
            </div>
            <div style={{ display: "flex", gap: "12px" }}>
              <button
                onClick={handleCopy}
                style={{
                  flex: "1",
                  padding: "14px",
                  background: "#3b82f6",
                  color: "white",
                  border: "none",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontWeight: "600",
                  fontSize: "15px",
                  transition: "all 0.2s",
                  boxShadow: "0 2px 8px rgba(59, 130, 246, 0.3)"
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "#2563eb";
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow = "0 4px 12px rgba(59, 130, 246, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "#3b82f6";
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = "0 2px 8px rgba(59, 130, 246, 0.3)";
                }}
              >
                📋 Copier le texte
              </button>
              <button
                onClick={handleClear}
                style={{
                  padding: "14px 24px",
                  background: "#64748b",
                  color: "white",
                  border: "none",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontWeight: "600",
                  fontSize: "15px",
                  transition: "all 0.2s"
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "#475569";
                  e.target.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "#64748b";
                  e.target.style.transform = "translateY(0)";
                }}
              >
                🔄 Nouveau texte
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <div style={{ 
          marginTop: "40px", 
          paddingTop: "25px", 
          borderTop: "2px solid #e5e7eb",
          textAlign: "center",
          color: "#6b7280",
          fontSize: "14px"
        }}>
          <p style={{ margin: "0" }}>
            💡 <strong>Astuce :</strong> Plus votre texte est détaillé, meilleure sera la correction
          </p>
        </div>
      </div>

      {/* Animation CSS en inline */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

export default App;