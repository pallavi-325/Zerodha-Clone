import react from 'react';

function Hero() {
    return (
        <div className='container border-bottom mb-5'>
            <div className='row text-center p-5 mt-5'>
                <h1 >Zerodha Products</h1>
                <h4 className='text-muted mt-3 '>Sleek, modern, and intuitive trading platforms</h4>
                <p className='mt-3'>Check out our <a href="/investments_offerings" className="text-decoration-none">investment offerings <i className="fa fa-long-arrow-right" aria-hidden="true"></i></a></p>
            </div>

        </div>
    );
}
export default Hero;