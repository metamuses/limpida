import React, { useState } from 'react';
import { Globe, Eye, EyeOff, Check, X, XCircle, RefreshCw, MessageSquare, Mail, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { commonWords } from './dictionary';

const Header = ({ onReset }: { onReset?: () => void }) => {
  const [langOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState('IT');

  return (
    <header className="flex justify-between items-center px-4 py-3 md:px-8 bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="flex items-center cursor-pointer" onClick={onReset}>
        <img
          src={`${import.meta.env.BASE_URL}logo.svg`}
          alt="LimpIDa"
          className="h-8 md:h-10 w-auto object-contain"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
            e.currentTarget.parentElement?.querySelector('span')?.classList.remove('hidden');
          }}
        />
        <span className="hidden font-bold text-xl text-blue-700 tracking-tight">LimpIDa</span>
      </div>
      <div className="relative">
        <button
          onClick={() => setLangOpen(!langOpen)}
          className="p-1.5 hover:bg-gray-100 rounded-sm transition-colors flex items-center gap-1.5 cursor-pointer"
          title="Cambia lingua"
        >
          <Globe className="w-6 h-6 text-gray-900" />
          <span className="text-base font-medium text-gray-700">{lang}</span>
        </button>
        {langOpen && (
          <div className="absolute right-0 mt-2 w-24 bg-white border border-gray-200 shadow-sm rounded-sm overflow-hidden z-20">
            {['IT', 'EN', 'FR', 'DE'].map(l => (
              <button
                key={l}
                className={`w-full text-left px-4 py-2 text-base hover:bg-gray-50 transition-colors ${lang === l ? 'font-bold bg-gray-50' : 'text-gray-700'}`}
                onClick={() => { setLang(l); setLangOpen(false); }}
              >
                {l}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

const PageTitle = ({ title, step, totalSteps }: { title: string, step?: number, totalSteps?: number }) => (
  <div className="mb-6 mt-2">
    <h1 className="text-[28px] md:text-3xl font-normal text-gray-900 mb-3">{title}</h1>
    {totalSteps && step !== undefined ? (
      <>
        <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden mb-2">
          <div
            className="h-full bg-gray-900 transition-all duration-500 ease-out"
            style={{
              width: `${(step / totalSteps) * 100}%`
            }}
          />
        </div>
        <p className="text-base text-gray-600">{step}/{totalSteps}</p>
      </>
    ) : (
      <div className="h-[2px] w-full bg-gray-200" />
    )}
  </div>
);

const ButtonOutline = ({ children, onClick, className = "", type = "button", disabled = false }: any) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    className={`border border-gray-900 text-gray-900 text-center py-2.5 px-4 rounded-sm transition-colors duration-200 font-normal ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'} ${className}`}
  >
    {children}
  </button>
);

const Input = ({ label, type = "text", value, onChange, icon, onIconClick, placeholder, onKeyDown, onFocus, onClick, autoComplete, inputMode, autoCapitalize }: any) => (
  <div className="mb-4">
    {label && <label className="block text-base text-gray-600 mb-1">{label}</label>}
    <div className="relative">
      <input
        type={type}
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        onFocus={onFocus}
        onClick={onClick}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        autoCapitalize={autoCapitalize}
        className="w-full border border-gray-400 p-2.5 rounded-sm focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900 text-gray-900 bg-white transition-colors"
      />
      {icon && (
        <button
          type="button"
          onClick={onIconClick}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none p-1"
        >
          {icon}
        </button>
      )}
    </div>
  </div>
);

const ConfirmDialog = ({ title, message, confirmLabel, cancelLabel, onConfirm, onCancel }: {
  title: string,
  message: string,
  confirmLabel: string,
  cancelLabel: string,
  onConfirm: () => void,
  onCancel: () => void,
}) => {
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onCancel]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-gray-900/40" onClick={onCancel} />
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.15, ease: "easeOut" }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        className="relative w-full max-w-md bg-white border border-gray-200 rounded-sm shadow-lg p-6"
      >
        <h2 id="confirm-dialog-title" className="text-xl font-normal text-gray-900 mb-3">{title}</h2>
        <p className="text-base text-gray-800 leading-relaxed mb-8">{message}</p>
        <div className="flex flex-col-reverse gap-3 md:flex-row md:justify-end">
          <ButtonOutline onClick={onCancel} className="px-6">
            {cancelLabel}
          </ButtonOutline>
          <button
            type="button"
            onClick={onConfirm}
            autoFocus
            className="border border-red-600 bg-red-600 text-white text-center py-2.5 px-6 rounded-sm transition-colors duration-200 font-normal hover:bg-red-700 hover:border-red-700"
          >
            {confirmLabel}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const Step0 = ({ onNext }: { onNext: () => void }) => (
  <div>
    <PageTitle title="Recupero credenziali" />
    <div className="flex flex-col gap-5 mt-10 md:mt-12">
      <ButtonOutline onClick={() => alert('Non implementato in questo prototipo.')} className="w-full py-3">
        Voglio recuperare il nome utente
      </ButtonOutline>
      <ButtonOutline onClick={onNext} className="w-full py-3">
        Voglio fare il reset della password
      </ButtonOutline>
    </div>
  </div>
);

const Step1 = ({ onNext, email, setEmail }: { onNext: () => void, email: string, setEmail: (email: string) => void }) => {
  const [isRobotChecked, setIsRobotChecked] = useState(false);

  return (
    <div>
      <PageTitle title="Recupero password" step={1} totalSteps={5} />
      <div className="border-[1.5px] border-gray-500 p-5 md:p-6 rounded-sm mt-6 bg-white">
        <Input
          label="Nome utente"
          type="email"
          autoCapitalize="none"
          placeholder="mariorossi12@mail.com"
          value={email}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
          icon={<XCircle className="w-5 h-5" />}
          onIconClick={() => setEmail('')}
        />
        <p className="text-sm text-gray-500 mb-6 -mt-2">Il nome utente è la tua e-mail</p>

        <div className="border border-gray-300 rounded-sm p-4 flex items-center justify-between mb-3 bg-gray-50">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsRobotChecked(!isRobotChecked)}
              className={`w-6 h-6 border-2 flex items-center justify-center rounded-sm transition-colors focus:outline-none ${
                isRobotChecked ? 'border-gray-900 bg-gray-900' : 'border-gray-400 bg-white hover:border-gray-500'
              }`}
            >
              {isRobotChecked && <Check className="w-4 h-4 text-white" />}
            </button>
            <span className="text-base font-medium text-gray-700">Non sono un robot</span>
          </div>
          <div className="flex flex-col items-center">
            <RefreshCw className="w-6 h-6 text-gray-400" />
          </div>
        </div>
        <p className="text-base text-gray-600 mb-8">Premi la casella per confermare di non essere un robot</p>

        <ButtonOutline onClick={onNext} className="px-8" disabled={!isRobotChecked}>
          Prosegui
        </ButtonOutline>
      </div>
    </div>
  );
};

const Step2 = ({ email }: { email: string }) => {
  return (
    <div>
      <PageTitle title="Invio e-mail" step={2} totalSteps={5} />
      <div className="mt-6 text-gray-800 text-base leading-relaxed space-y-4">
        <p>Abbiamo inviato una e-mail all’indirizzo <span className="font-bold">{email || "mariorossi12@gmail.com"}</span>.</p>
        <p>Se il nome utente inserito è corretto riceverai una e-mail con un collegamento (link) da premere (click). Una volta premuto il collegamento, ti verrà chiesto di inserire un codice temporaneo che riceverai tramite messaggio (SMS).</p>
      </div>
    </div>
  );
};

const Step3 = ({ onNext }: { onNext: () => void }) => {
  const [code, setCode] = useState('');

  const resendSms = () => {
    // In a real scenario, this would trigger a new SMS.
    // For this prototype, we just log or do nothing.
    console.log("Resending SMS...");
  };

  return (
    <div>
      <PageTitle title="Inserisci codice" step={3} totalSteps={5} />
      <p className="mt-6 text-base font-medium text-gray-800">
        Abbiamo inviato un messaggio al numero che finisce con 000.
      </p>
      <div className="mt-4 border-[1.5px] border-gray-200 p-5 md:p-6 bg-gray-50 rounded-sm">
        <p className="mb-5 text-base text-gray-700 leading-relaxed">
          Inserisci il codice temporaneo ricevuto tramite messaggio (SMS) <span className="font-bold">premendo sul numero che ti apparirà sopra la tastiera</span>.
        </p>
        <Input
          label="Inserisci codice temporaneo (5 cifre)"
          placeholder="Codice SMS"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          value={code}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            setCode(e.target.value);
          }}
          icon={<XCircle className="w-5 h-5" />}
          onIconClick={() => setCode('')}
        />

        <div className="mt-8">
          <ButtonOutline onClick={onNext} className="px-8" disabled={code.length < 5}>
            Prosegui
          </ButtonOutline>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <p className="text-base text-gray-900 text-left block w-full">
          Non hai ricevuto il messaggio? <button type="button" onClick={resendSms} className="underline hover:no-underline font-medium">Invia di nuovo</button>
        </p>
        <p className="text-base text-gray-900 text-left block w-full">
          Hai cambiato numero di telefono? <a href="tel:800779077" className="underline hover:no-underline font-medium">Chiama l'assistenza.</a>
        </p>
      </div>
    </div>
  );
};

const Step4 = ({ onNext, onCancel }: { onNext: () => void, onCancel?: () => void }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const consiglioRef = React.useRef<HTMLDivElement>(null);

  const has3Consecutive = /([A-Za-z])\1\1/.test(password);
  const hasYear = /\d{4}/.test(password);

  // Check if any common word (length >= 4) is present in the password
  const lowerPass = password.toLowerCase();
  const hasCommonWord = commonWords.some(word => word.length >= 4 && lowerPass.includes(word));

  React.useEffect(() => {
    if ((hasCommonWord || hasYear || has3Consecutive) && password) {
      consiglioRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [hasCommonWord, hasYear, has3Consecutive, password]);

  const has8Chars = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);

  const isPasswordValid =
    !has3Consecutive &&
    !hasYear &&
    !hasCommonWord &&
    has8Chars &&
    hasUpper &&
    hasLower &&
    hasNumber &&
    hasSpecial;

  const canSubmit = isPasswordValid && password !== '' && password === confirmPassword;

  const renderRuleIcon = (isSatisfied: boolean) => {
    if (!password) {
      return <div className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-2 mx-1.5 shrink-0" />;
    }
    if (isSatisfied) {
      return <Check className="w-4 h-4 mt-0.5 shrink-0 text-green-600" />;
    }
    return <X className="w-4 h-4 mt-0.5 shrink-0 text-red-500" />;
  };

  const getRuleClass = (isSatisfied: boolean) => {
    if (!password) return 'text-gray-500';
    return isSatisfied ? 'text-green-600 font-medium' : 'text-red-500 font-medium';
  };

  return (
    <div>
      <PageTitle title="Crea password" step={4} totalSteps={5} />
      <div className="border-[1.5px] border-gray-500 p-5 md:p-6 rounded-sm mt-6">
        <div className="mb-6 text-base text-gray-800 space-y-5">
          <div>
            <p className="mb-2 text-gray-600">La password deve contenere:</p>
            <ul className="space-y-1.5 ml-1">
              <li className={`flex items-start gap-2.5 ${getRuleClass(!has3Consecutive)}`}>{renderRuleIcon(!has3Consecutive)} <span>Nessuna ripetizione di 3 caratteri consecutivi uguali (Aaa)</span></li>
              <li className={`flex items-start gap-2.5 ${getRuleClass(!hasYear)}`}>{renderRuleIcon(!hasYear)} <span>Nessun annata (1980)</span></li>
              <li className={`flex items-start gap-2.5 ${getRuleClass(!hasCommonWord)}`}>{renderRuleIcon(!hasCommonWord)} <span>Nessuna parola comune o nome proprio (verde, Luca)</span></li>
              <li className={`flex items-start gap-2.5 ${getRuleClass(hasNumber)}`}>{renderRuleIcon(hasNumber)} <span>almeno un numero (123)</span></li>
              <li className={`flex items-start gap-2.5 ${getRuleClass(hasSpecial)}`}>{renderRuleIcon(hasSpecial)} <span>almeno un carattere speciale (+ %! ? .)</span></li>
              <li className={`flex items-start gap-2.5 ${getRuleClass(has8Chars)}`}>{renderRuleIcon(has8Chars)} <span>almeno 8 caratteri</span></li>
              <li className={`flex items-start gap-2.5 ${getRuleClass(hasUpper)}`}>{renderRuleIcon(hasUpper)} <span>almeno una lettera maiuscola (A)</span></li>
              <li className={`flex items-start gap-2.5 ${getRuleClass(hasLower)}`}>{renderRuleIcon(hasLower)} <span>almeno una lettera minuscola (b)</span></li>
            </ul>
          </div>
        </div>

        <Input
          label="Password"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
          placeholder="Inserisci password"
          icon={showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          onIconClick={() => setShowPassword(!showPassword)}
        />

        <div className="mt-3 mb-8 text-base text-gray-800 font-bold" ref={consiglioRef}>
          <p className="mb-1 text-gray-900">Un consiglio:</p>
          <p className="text-gray-900">cambia alcune lettere della parola che ti viene in mente con dei numeri</p>
          <p className="mt-2 text-gray-900 font-bold text-base">R1sposta! | Conferm4? | Scriv3re+</p>
        </div>

        <div className="mt-8">
          <Input
            label="Ripeti password"
            type={showConfirm ? "text" : "password"}
            value={confirmPassword}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setConfirmPassword(e.target.value)}
            placeholder="Ripeti password"
            icon={showConfirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            onIconClick={() => setShowConfirm(!showConfirm)}
          />
          <p className={`text-base -mt-2 ${confirmPassword && password !== confirmPassword ? 'text-red-500 font-medium' : 'text-gray-600'}`}>Le due password devono coincidere</p>
        </div>

        <div className="mt-8 pt-5 border-t border-gray-300">
          <p className="text-base font-bold text-gray-800 mb-5">Ricordati di conservare la password</p>
          <ButtonOutline onClick={onNext} className="px-8" disabled={!canSubmit}>
            Prosegui
          </ButtonOutline>
        </div>
      </div>
      {onCancel && (
        <div className="mt-6 flex justify-end">
          <button
            onClick={() => setShowCancelConfirm(true)}
            className="text-red-600 underline text-base font-medium hover:text-red-700 transition-colors"
          >
            Annulla
          </button>
        </div>
      )}
      <AnimatePresence>
        {showCancelConfirm && onCancel && (
          <ConfirmDialog
            title="Vuoi annullare?"
            message="Se annulli, la procedura di recupero della password si interrompe e dovrai ricominciare da capo."
            confirmLabel="Sì, annulla"
            cancelLabel="No, continua"
            onConfirm={onCancel}
            onCancel={() => setShowCancelConfirm(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

const Step5 = () => (
  <div>
    <PageTitle title="Modifica avvenuta" step={5} totalSteps={5} />
    <div className="mt-8 text-gray-800 text-base leading-relaxed">
      <p>Password modificata correttamente. Ti abbiamo inviato una e-mail di conferma avvenuta modifica della password.</p>
    </div>
  </div>
);

const StepWrapper = ({ children, stepKey }: { children: React.ReactNode, stepKey: number }) => (
  <motion.div
    key={stepKey}
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -15 }}
    transition={{ duration: 0.3, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [step, setStep] = useState(0);
  const [email, setEmail] = useState('');

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const stepParam = params.get('step');
    if (stepParam && !isNaN(Number(stepParam))) {
      setStep(Number(stepParam));
    }
  }, []);

  React.useEffect(() => {
    if (step !== 3) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [step]);

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => Math.max(0, s - 1));

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-sans selection:bg-gray-900 selection:text-white">
      <Header onReset={() => setStep(0)} />
      <main className="max-w-xl mx-auto md:mt-10 bg-white min-h-[calc(100vh-73px)] md:min-h-[auto] md:shadow-sm md:rounded-sm border-x border-b md:border border-gray-200 overflow-hidden">
        <div className="p-6 md:p-10">
          <AnimatePresence mode="wait">
            {step === 0 && <StepWrapper stepKey={0}><Step0 onNext={nextStep} /></StepWrapper>}
            {step === 1 && <StepWrapper stepKey={1}><Step1 onNext={nextStep} email={email} setEmail={setEmail} /></StepWrapper>}
            {step === 2 && <StepWrapper stepKey={2}><Step2 email={email} /></StepWrapper>}
            {step === 3 && <StepWrapper stepKey={3}><Step3 onNext={nextStep} /></StepWrapper>}
            {step === 4 && <StepWrapper stepKey={4}><Step4 onNext={nextStep} onCancel={() => setStep(0)} /></StepWrapper>}
            {step === 5 && <StepWrapper stepKey={5}><Step5 /></StepWrapper>}
          </AnimatePresence>

          {step > 0 && step < 5 && step !== 3 && step !== 4 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-8 flex items-center justify-between"
            >
              <button
                onClick={prevStep}
                className="text-base text-gray-500 hover:text-gray-900 transition-colors underline"
              >
                Torna indietro
              </button>
              {step === 2 && (
                <button
                  onClick={nextStep}
                  className="text-base italic text-gray-500 hover:text-gray-900 transition-colors underline"
                >
                  [DEV] Ho ricevuto la mail
                </button>
              )}
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
