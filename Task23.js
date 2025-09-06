import React, { useState } from 'react';
import { Accordion, AccordionSummary, AccordionDetails, Card, CardContent, Typography, Carousel } from '@mui/material';

const App = () => {
    const [expanded, setExpanded] = useState(false);

    const handleChange = (panel) => (event, isExpanded) => {
        setExpanded(isExpanded ? panel : false);
    };

    return (
        <div>
            <header>
                <h1>Material UI Practice</h1>
            </header>
            <main>
                <Card>
                    <CardContent>
                        <Typography variant="h5">Card Title</Typography>
                        <Typography>This is a simple card example.</Typography>
                    </CardContent>
                </Card>
                <Accordion expanded={expanded === 'panel1'} onChange={handleChange('panel1')}>
                    <AccordionSummary>
                        <Typography>Accordion Header</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography>Accordion content goes here.</Typography>
                    </AccordionDetails>
                </Accordion>
                <Carousel>
                    <img src="image1.jpg" alt="Image 1" />
                    <img src="image2.jpg" alt="Image 2" />
                </Carousel>
            </main>
            <footer>
                <p>© 2023 Your Company</p>
            </footer>
        </div>
    );
};

export default App;
