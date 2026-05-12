import CrudPage from '../../components/CrudPage';
import { crudConfigs } from '../crudConfigs';

export default function Niveaux() {
    return <CrudPage {...crudConfigs.niveaux} />;
}
