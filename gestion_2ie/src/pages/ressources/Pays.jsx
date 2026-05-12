import CrudPage from '../../components/CrudPage';
import { crudConfigs } from '../crudConfigs';

export default function Pays() {
    return <CrudPage {...crudConfigs.pays} />;
}
