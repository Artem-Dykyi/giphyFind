import { Component } from "react";
import {GiftList} from "./components/GifList";
import { GiftSearch } from "./components/GifSearch";
import axios from "axios";
import './index.css'


export class App extends Component{
  state = {
        gifts:[],
        searchValue:""
    }

handleChange=(e)=>{
  this.setState({searchValue: e.target.value})
}

handeSubmit = async (e)=>{
  e.preventDefault();

  const { searchValue } = this.state;

    if (!searchValue.trim()) return;

    const response = await axios.get(
      `https://api.giphy.com/v1/stickers/search?api_key=sDPtQuvhmkOxInK5vF6i1DTaZ0eMwI4p&q=${searchValue}&limit=10&offset=0&rating=pg-13&lang=en&bundle=messaging_non_clips`
    );
    this.setState({ gifts: response.data.data });
}

  render(){
    return (
        <div className="App">
          <h2 className="main-title">Введіть будь яке слово на англійській мові наприклад cat</h2>
          <GiftSearch
          onSubmit={this.handeSubmit}
          onChange={this.handleChange}
          valueSearch={this.state.searchValue}
        />
        <GiftList gifts={this.state.gifts} />
        </div>
      );
  }
}

export default App;
