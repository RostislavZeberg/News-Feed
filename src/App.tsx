import { Provider } from 'react-redux';
import { Layout } from 'antd';

import { store } from './store/store';
import NewsList from './features/NewsList';

const { Header, Content } = Layout;

function App() {
  return (
    <Provider store={store}>
      <Layout>
        <Header style={{ color: 'white', textAlign: 'center' }}>
          <h1>News Feed</h1>
        </Header>
        <Content style={{ padding: '0 50px', marginTop: 24 }}>
          <NewsList />
        </Content>
      </Layout>
    </Provider>
  );
}

export default App;