import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { AtomLinkComponent } from '../../lib/atoms/atom-link.component/atom-link.component';

const meta: Meta<AtomLinkComponent> = {
  title: 'Atoms/Link',
  component: AtomLinkComponent,
  decorators: [
    moduleMetadata({
      imports: [AtomLinkComponent],
    }),
  ],
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Clickable text link used in tables and navigation.
        `,
      },
    },
  },
  argTypes: {
    text: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<AtomLinkComponent>;

export const Default: Story = {
  args: {
    text: 'XU_30202600000002',
  },
};

export const InTable: Story = {
  render: () => ({
    template: `
      <table>
        <tr>
          <td style="padding:12px">
            <app-atom-link text="XU_30202500000155"></app-atom-link>
          </td>
        </tr>
      </table>
    `,
  }),
};

export const Inline: Story = {
  render: () => ({
    template: `
      <p>
        Reference:
        <app-atom-link text="View details"></app-atom-link>
      </p>
    `,
  }),
};
