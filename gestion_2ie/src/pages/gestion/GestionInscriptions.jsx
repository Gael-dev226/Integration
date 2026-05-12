import CrudPage from '../../components/CrudPage';
import { crudConfigs } from '../crudConfigs';

export default function GestionInscriptions() {
    return <CrudPage {...crudConfigs.inscriptions} />;
}
