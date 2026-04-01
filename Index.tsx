import { motion } from 'framer-motion';
import { QrCode, ChefHat, Settings, UtensilsCrossed, Receipt } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import LanguageToggle from '@/components/LanguageToggle';

const Index = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md mx-auto"
      >
        <div className="absolute top-4 right-4">
          <LanguageToggle />
        </div>

        <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <UtensilsCrossed className="h-10 w-10 text-primary" />
        </div>
        <h1 className="text-4xl font-display font-semibold text-foreground mb-2">{t('quickserve')}</h1>
        <p className="text-muted-foreground mb-10">{t('qrBasedOrdering')}</p>

        <div className="space-y-3">
          <Button
            className="w-full h-14 rounded-2xl bg-primary text-primary-foreground text-base font-medium gap-2"
            onClick={() => navigate('/landing')}
          >
            <QrCode className="h-5 w-5" /> {t('customerMenu')}
          </Button>
          <Button
            variant="outline"
            className="w-full h-14 rounded-2xl text-base font-medium gap-2"
            onClick={() => navigate('/kitchen')}
          >
            <ChefHat className="h-5 w-5" /> {t('kitchenDashboard')}
          </Button>
          <Button
            variant="outline"
            className="w-full h-14 rounded-2xl text-base font-medium gap-2"
            onClick={() => navigate('/admin')}
          >
            <Settings className="h-5 w-5" /> {t('adminDashboard')}
          </Button>
          <Button
            variant="outline"
            className="w-full h-14 rounded-2xl text-base font-medium gap-2"
            onClick={() => navigate('/cashier')}
          >
            <Receipt className="h-5 w-5" /> {t('cashierDashboardNav')}
          </Button>
        </div>

        <p className="text-xs text-muted-foreground mt-8">
          {t('qrInfo')}
        </p>
      </motion.div>
    </div>
  );
};

export default Index;
