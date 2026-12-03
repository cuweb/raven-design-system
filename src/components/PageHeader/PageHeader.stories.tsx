import type { Meta, StoryObj } from '@storybook/react-vite';
import { PageHeader } from './PageHeader';
import { Main } from '../Main/Main';
import { Section } from '../Section/Section';

const headingLevels = ['h1', 'h2', 'h3'] as const;

const meta: Meta<typeof PageHeader> = {
    title: 'Components/Media & Banners/Page Header',
    component: PageHeader,
    tags: ['!autodocs'],
    argTypes: {
        as: {
            control: 'inline-radio',
            options: ['h1', 'h2', 'h3'],
        },
    },
    parameters: {
        controls: {
            sort: 'requiredFirst',
        },
    },
};

export default meta;
type Story = StoryObj<typeof PageHeader>;

export const Default: Story = {
    args: {
        header: 'Page Header',
        as: 'h1',
        content:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc varius feugiat euismod. Ut ut diam dapibus nisi ullamcorper sollicitudin id vitae turpis.',
        isWhite: false,
        isCenter: false,
        noUnderline: false,
    },
    render: (args) => (
        <Main>
            <Section>
                <PageHeader {...args} />
            </Section>
        </Main>
    ),
};

export const WithPreHeader: Story = {
    args: {
        as: 'h1',
        preHeader: 'Faculty of Science',
        header: 'Department of Biology',
    },
    render: (args) => (
        <Main>
            <Section>
                <PageHeader {...args} />
            </Section>
        </Main>
    ),
};

export const WithPronoun: Story = {
    args: {
        as: 'h1',
        header: 'Dr. Jane Smith',
        pronoun: 'she/her',
        content: 'Associate Professor, Department of Computer Science.',
    },
    render: (args) => (
        <Main>
            <Section>
                <PageHeader {...args} />
            </Section>
        </Main>
    ),
};

export const Centered: Story = {
    args: {
        as: 'h1',
        header: 'Centered Page Header',
        content: 'This variant centers the heading, underline, and content text.',
        isCenter: true,
    },
    render: (args) => (
        <Main>
            <Section>
                <PageHeader {...args} />
            </Section>
        </Main>
    ),
};

export const NoUnderline: Story = {
    args: {
        as: 'h1',
        header: 'No Underline Variant',
        content: 'The red accent underline is omitted.',
        noUnderline: true,
    },
    render: (args) => (
        <Main>
            <Section>
                <PageHeader {...args} />
            </Section>
        </Main>
    ),
};

export const HeadingLevels: Story = {
    render: () => (
        <Main>
            <Section>
                {headingLevels.map((level) => (
                    <PageHeader key={level} header={`Heading: ${level}`} as={level} />
                ))}
            </Section>
        </Main>
    ),
};
