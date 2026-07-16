import {ProductsPage} from '@/components/common/simple-pages';import {getProducts} from '@/services/data';export default function Page(){return <ProductsPage products={getProducts()}/>}
