import { OrderProvider } from '@/context/OrderContext';
import Home from '@/components/Home';

export default function Page() {
  return (
    <OrderProvider>
      <Home />
    </OrderProvider>
  );
}
