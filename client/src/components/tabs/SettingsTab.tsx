import {
  Globe,
  Brain,
  Bell,
  Link2,
  RefreshCw,
  Save,
  Trash2,
  Check,
  X,
  Plus,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Toggle } from '@/components/ui/Toggle';
import { Slider } from '@/components/ui/Slider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/Select';
import { useAppStore } from '@/store/appStore';
import { cn } from '@/utils/cn';

export default function SettingsTab() {
  const {
    settings,
    toggleSource,
    updateAIConfidence,
    toggleNotification,
    updateSettings,
  } = useAppStore();

  const handleReset = () => {
    // Reset to default settings
    if (confirm('Voulez-vous réinitialiser tous les paramètres ?')) {
      window.location.reload();
    }
  };

  const handleSave = () => {
    // In a real app, this would save to backend
    alert('Paramètres sauvegardés !');
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">
            Configuration de l'Agent
          </h2>
          <p className="text-sm text-text-muted mt-1">
            Personnalisez votre agent de veille stratégique
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sources de Veille */}
        <section className="bg-bg-card rounded-lg border border-white/5 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Globe className="w-5 h-5 text-primary-light" />
            <h3 className="font-semibold text-text-primary">Sources de Veille</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {settings.sources.map((source) => (
              <div
                key={source.id}
                className={cn(
                  'flex items-center justify-between p-3 rounded-lg border transition-colors',
                  source.enabled
                    ? 'bg-primary/5 border-primary/30'
                    : 'bg-bg-elevated border-white/5'
                )}
              >
                <span className="text-sm text-text-primary">{source.name}</span>
                <Toggle
                  checked={source.enabled}
                  onCheckedChange={() => toggleSource(source.id)}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Concurrents Surveillés */}
        <section className="bg-bg-card rounded-lg border border-white/5 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-success" />
              <h3 className="font-semibold text-text-primary">
                Concurrents Surveillés
              </h3>
            </div>
            <Button variant="ghost" size="sm" className="gap-1">
              <Plus className="w-4 h-4" />
              Ajouter
            </Button>
          </div>
          <div className="space-y-2 max-h-[300px] overflow-y-auto">
            {settings.watchedCompetitors.slice(0, 8).map((competitor) => (
              <div
                key={competitor.id}
                className="flex items-center justify-between p-3 bg-bg-elevated rounded-lg border border-white/5"
              >
                <div className="flex items-center gap-2">
                  <span>{competitor.flag}</span>
                  <span className="text-sm text-text-primary">
                    {competitor.name}
                  </span>
                </div>
                <button className="p-1 text-text-muted hover:text-danger transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
          <p className="text-xs text-text-muted mt-3">
            +{settings.watchedCompetitors.length - 8} autres concurrents
          </p>
        </section>

        {/* Paramètres IA */}
        <section className="bg-bg-card rounded-lg border border-white/5 p-6">
          <div className="flex items-center gap-2 mb-6">
            <Brain className="w-5 h-5 text-purple" />
            <h3 className="font-semibold text-text-primary">Paramètres IA</h3>
          </div>
          <div className="space-y-6">
            {/* Confidence Threshold */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm text-text-secondary">
                  Seuil de confiance minimum
                </label>
                <span className="text-sm font-mono text-primary-light">
                  {settings.ai.confidenceThreshold}%
                </span>
              </div>
              <Slider
                value={[settings.ai.confidenceThreshold]}
                onValueChange={([value]) => updateAIConfidence(value)}
                max={100}
                min={0}
                step={5}
              />
            </div>

            {/* Analysis Frequency */}
            <div>
              <label className="text-sm text-text-secondary block mb-2">
                Fréquence d'analyse
              </label>
              <Select
                value={settings.ai.analysisFrequency}
                onValueChange={(value) =>
                  updateSettings({
                    ai: { ...settings.ai, analysisFrequency: value as typeof settings.ai.analysisFrequency },
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="realtime">Temps réel</SelectItem>
                  <SelectItem value="hourly">Toutes les heures</SelectItem>
                  <SelectItem value="daily">Quotidien</SelectItem>
                  <SelectItem value="weekly">Hebdomadaire</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Alert Sensitivity */}
            <div>
              <label className="text-sm text-text-secondary block mb-2">
                Sensibilité des alertes
              </label>
              <Select
                value={settings.ai.alertSensitivity}
                onValueChange={(value) =>
                  updateSettings({
                    ai: { ...settings.ai, alertSensitivity: value as typeof settings.ai.alertSensitivity },
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="high">Haute (plus d'alertes)</SelectItem>
                  <SelectItem value="medium">Moyenne</SelectItem>
                  <SelectItem value="low">Basse (moins d'alertes)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        {/* Notifications */}
        <section className="bg-bg-card rounded-lg border border-white/5 p-6">
          <div className="flex items-center gap-2 mb-6">
            <Bell className="w-5 h-5 text-warning" />
            <h3 className="font-semibold text-text-primary">Notifications</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-primary">Email</p>
                <p className="text-xs text-text-muted">
                  Recevoir les alertes par email
                </p>
              </div>
              <Toggle
                checked={settings.notifications.email}
                onCheckedChange={() => toggleNotification('email')}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-primary">Slack</p>
                <p className="text-xs text-text-muted">
                  Notifications sur Slack
                </p>
              </div>
              <Toggle
                checked={settings.notifications.slack}
                onCheckedChange={() => toggleNotification('slack')}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-primary">SMS</p>
                <p className="text-xs text-text-muted">
                  Alertes critiques par SMS
                </p>
              </div>
              <Toggle
                checked={settings.notifications.sms}
                onCheckedChange={() => toggleNotification('sms')}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-primary">In-App</p>
                <p className="text-xs text-text-muted">
                  Notifications dans l'application
                </p>
              </div>
              <Toggle
                checked={settings.notifications.inApp}
                onCheckedChange={() => toggleNotification('inApp')}
              />
            </div>
          </div>
        </section>

        {/* Intégrations */}
        <section className="bg-bg-card rounded-lg border border-white/5 p-6 lg:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <Link2 className="w-5 h-5 text-primary-light" />
            <h3 className="font-semibold text-text-primary">Intégrations API</h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {settings.integrations.map((integration) => (
              <div
                key={integration.id}
                className={cn(
                  'p-4 rounded-lg border text-center transition-colors',
                  integration.connected
                    ? 'bg-success/5 border-success/30'
                    : 'bg-bg-elevated border-white/5'
                )}
              >
                <p className="text-sm font-medium text-text-primary mb-2">
                  {integration.name}
                </p>
                <div
                  className={cn(
                    'inline-flex items-center gap-1 px-2 py-1 rounded text-xs',
                    integration.connected
                      ? 'bg-success/20 text-success'
                      : 'bg-white/5 text-text-muted'
                  )}
                >
                  {integration.connected ? (
                    <>
                      <Check className="w-3 h-3" />
                      Connecté
                    </>
                  ) : (
                    <>
                      <X className="w-3 h-3" />
                      Non connecté
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Actions Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-white/5">
        <Button variant="outline" onClick={handleReset} className="gap-2 w-full sm:w-auto">
          <RefreshCw className="w-4 h-4" />
          Réinitialiser
        </Button>
        <Button onClick={handleSave} className="gap-2 w-full sm:w-auto">
          <Save className="w-4 h-4" />
          Sauvegarder
        </Button>
      </div>
    </div>
  );
}
